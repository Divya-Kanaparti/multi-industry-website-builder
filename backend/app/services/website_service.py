
from fastapi import HTTPException, status
from sqlalchemy.orm import Session, selectinload

from app.models.business_profile import (
    BusinessProfile,
    BusinessService,
    BusinessPortfolio,
    BusinessGalleryImage,
    BusinessReview,
)

from app.schemas.website import (
    BusinessProfileCreate,
    BusinessProfileUpdate,
)

from app.utils.map_utils import normalize_google_map_embed_url


def _load_profile(db: Session, website_id: int):
    """Load a business profile with all child records."""

    return (
        db.query(BusinessProfile)
        .options(
            selectinload(BusinessProfile.services),
            selectinload(BusinessProfile.portfolio),
            selectinload(BusinessProfile.gallery_images),
            selectinload(BusinessProfile.reviews),
        )
        .filter(BusinessProfile.id == website_id)
        .first()
    )


def _build_child_records(profile: BusinessProfile, data: dict):
    """Create child records and attach them to the profile."""

    profile.services = [
        BusinessService(**item, sort_order=index)
        for index, item in enumerate(data.get("services", []))
    ]

    profile.portfolio = [
        BusinessPortfolio(**item, sort_order=index)
        for index, item in enumerate(data.get("portfolio", []))
    ]

    profile.gallery_images = [
        BusinessGalleryImage(
            image_url=item["image_url"],
            caption=item.get("caption"),
            sort_order=index,
        )
        for index, item in enumerate(data.get("gallery_images", []))
    ]

    profile.reviews = [
        BusinessReview(**item)
        for item in data.get("reviews", [])
    ]


def create_business_profile(
    db: Session,
    user_id: int,
    payload: BusinessProfileCreate,
) -> BusinessProfile:

    data = payload.model_dump()

    data["google_map_link"] = normalize_google_map_embed_url(
        data.get("google_map_link")
    )

    _build_child_data = {
        "services": data.pop("services", []),
        "portfolio": data.pop("portfolio", []),
        "gallery_images": data.pop("gallery_images", []),
        "reviews": data.pop("reviews", []),
    }

    profile = BusinessProfile(
        user_id=user_id,
        is_published=False,
        **data,
    )

    _build_child_records(profile, _build_child_data)

    try:
        db.add(profile)
        db.commit()
        db.refresh(profile)

        return _load_profile(db, profile.id)

    except Exception:
        db.rollback()
        raise


def get_user_websites(
    db: Session,
    user_id: int,
) -> list[BusinessProfile]:

    return (
        db.query(BusinessProfile)
        .options(
            selectinload(BusinessProfile.services),
            selectinload(BusinessProfile.portfolio),
            selectinload(BusinessProfile.gallery_images),
            selectinload(BusinessProfile.reviews),
        )
        .filter(BusinessProfile.user_id == user_id)
        .order_by(BusinessProfile.id.desc())
        .all()
    )


def update_business_profile(
    db: Session,
    user_id: int,
    website_id: int,
    payload: BusinessProfileUpdate,
) -> BusinessProfile:

    profile = _load_profile(db, website_id)

    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Business profile not found.",
        )

    if profile.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to update this website.",
        )

    data = payload.model_dump(exclude_unset=True)

    child_fields = {
        "services",
        "portfolio",
        "gallery_images",
        "reviews",
    }

    protected_fields = {
        "slug",
        "is_published",
        "selected_template_id",
    }

    try:
        # Update scalar fields.
        for field, value in data.items():

            if field in child_fields or field in protected_fields:
                continue

            if field == "google_map_link":
                value = normalize_google_map_embed_url(value)

            if field == "contact_details" and value is None:
                continue

            setattr(profile, field, value)

        # Replace child records only when supplied.
        if data.get("services") is not None and "services" in data:
            profile.services = [
                BusinessService(**item, sort_order=index)
                for index, item in enumerate(data["services"])
            ]

        if data.get("portfolio") is not None and "portfolio" in data:
            profile.portfolio = [
                BusinessPortfolio(**item, sort_order=index)
                for index, item in enumerate(data["portfolio"])
            ]

        if data.get("gallery_images") is not None and "gallery_images" in data:
            profile.gallery_images = [
                BusinessGalleryImage(
                    image_url=item["image_url"],
                    caption=item.get("caption"),
                    sort_order=index,
                )
                for index, item in enumerate(data["gallery_images"])
            ]

        if data.get("reviews") is not None and "reviews" in data:
            profile.reviews = [
                BusinessReview(**item)
                for item in data["reviews"]
            ]

        db.commit()
        db.refresh(profile)

        return _load_profile(db, website_id)

    except Exception:
        db.rollback()
        raise


def delete_business_profile(
    db: Session,
    user_id: int,
    website_id: int,
) -> None:

    profile = _load_profile(db, website_id)

    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Business profile not found.",
        )

    if profile.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to delete this website.",
        )

    try:
        db.delete(profile)
        db.commit()

    except Exception:
        db.rollback()
        raise
