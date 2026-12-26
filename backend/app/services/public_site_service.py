
# from fastapi import HTTPException, status
# from sqlalchemy import exists
# from sqlalchemy.orm import Session, selectinload

# from app.models.business_profile import BusinessProfile
# from app.models.order_payment import OrderPayment
# from app.models.industry_theme import IndustryTheme

# from app.schemas.order import PublicSiteResponse


# def get_published_site_by_slug(
#     db: Session,
#     slug: str
# ) -> PublicSiteResponse:

#     # 1. Check whether a paid order exists for this website.
#     paid_order_exists = exists().where(
#         OrderPayment.website_id == BusinessProfile.id,
#         OrderPayment.payment_status == "paid"
#     ).correlate(BusinessProfile)

#     # 2. Fetch only published websites with a paid order.
#     website = (
#         db.query(BusinessProfile)
#         .options(
#             selectinload(BusinessProfile.services),
#             selectinload(BusinessProfile.portfolio),
#             selectinload(BusinessProfile.gallery_images),
#             selectinload(BusinessProfile.reviews),
#             selectinload(BusinessProfile.selected_template)
#         )
#         .filter(
#             BusinessProfile.slug == slug,
#             BusinessProfile.is_published.is_(True),
#             paid_order_exists
#         )
#         .first()
#     )

#     # 3. Do not expose unpublished or unpaid website data.
#     if website is None:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Site Not Published"
#         )

#     # 4. Fetch the selected template.
#     template = website.selected_template

#     if template is None:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Site Not Published"
#         )

#     # 5. Fetch the industry-specific theme.
#     industry_theme = (
#         db.query(IndustryTheme)
#         .filter(
#             IndustryTheme.industry_key == website.industry
#         )
#         .first()
#     )

#     if industry_theme is None:
#         raise HTTPException(
#             status_code=status.HTTP_404_NOT_FOUND,
#             detail="Site Not Published"
#         )

#     # 6. Return the public website response.
#     return PublicSiteResponse(
#         published=True,
#         website=website,
#         template=template,
#         industry_theme=industry_theme
#     )


# # Keep compatibility with the existing public_site.py router.
# def get_public_site(
#     db: Session,
#     slug: str
# ) -> PublicSiteResponse:

#     return get_published_site_by_slug(
#         db=db,
#         slug=slug
#     )


from fastapi import HTTPException, status
from sqlalchemy import exists
from sqlalchemy.orm import Session, selectinload

from app.models.business_profile import BusinessProfile
from app.models.order_payment import OrderPayment
from app.models.industry_theme import IndustryTheme

from app.schemas.order import PublicSiteResponse
from app.schemas.website import BusinessProfileOut


# Template access levels
TEMPLATE_LEVELS = {
    "basic": 1,
    "standard": 2,
    "professional": 3,
    "premium": 4
}


def get_published_site_by_slug(
    db: Session,
    slug: str
) -> PublicSiteResponse:

    # 1. Verify payment for the selected template
    paid_order_exists = exists().where(
        OrderPayment.website_id == BusinessProfile.id,
        OrderPayment.template_id == BusinessProfile.selected_template_id,
        OrderPayment.payment_status == "paid"
    ).correlate(BusinessProfile)

    # 2. Fetch only published and paid websites
    website = (
        db.query(BusinessProfile)
        .options(
            selectinload(BusinessProfile.services),
            selectinload(BusinessProfile.portfolio),
            selectinload(BusinessProfile.gallery_images),
            selectinload(BusinessProfile.reviews),
            selectinload(BusinessProfile.selected_template)
        )
        .filter(
            BusinessProfile.slug == slug,
            BusinessProfile.is_published.is_(True),
            paid_order_exists
        )
        .first()
    )

    # 3. Reject unpublished or unpaid websites
    if website is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Site Not Published"
        )

    # 4. Fetch the selected template
    template = website.selected_template

    if template is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Site Not Published"
        )

    # 5. Determine template access level
    tier_name = template.tier_name.strip().lower()
    template_level = TEMPLATE_LEVELS.get(tier_name)

    if template_level is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Invalid website template"
        )

    # 6. Fetch the industry-specific theme
    industry_theme = (
        db.query(IndustryTheme)
        .filter(
            IndustryTheme.industry_key == website.industry
        )
        .first()
    )

    if industry_theme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Site Not Published"
        )

    # 7. Create a response copy without modifying the database
    website_data = BusinessProfileOut.model_validate(
        website,
        from_attributes=True
    )

    restricted_fields = {}

    # Basic: hide Standard and higher-tier features
    if template_level < 2:
        restricted_fields.update({
            "founder_photo_url": None,
            "about_founder": None,
            "total_projects": 0,
            "total_clients": 0,
            "google_map_link": None
        })

    # Basic and Standard: hide Professional features
    if template_level < 3:
        restricted_fields.update({
            "portfolio": [],
            "gallery_images": [],
            "reviews": []
        })

    # Apply restrictions only to the public response
    public_website = website_data.model_copy(
        update=restricted_fields
    )

    # 8. Return the filtered public website response
    return PublicSiteResponse(
        published=True,
        website=public_website,
        template=template,
        industry_theme=industry_theme
    )


# Keep compatibility with the existing public_site.py router
def get_public_site(
    db: Session,
    slug: str
) -> PublicSiteResponse:

    return get_published_site_by_slug(
        db=db,
        slug=slug
    )