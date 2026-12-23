from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.business_profile import (
    BusinessProfile,
    BusinessService,
    BusinessPortfolio,
    BusinessGalleryImage,
    BusinessReview
)


def website_data(
    db: Session,
    website: BusinessProfile
) -> dict:

    # Main business profile information
    fields = (
        "id",
        "user_id",
        "company_name",
        "slug",
        "tagline",
        "industry",
        "about_company",
        "logo_url",
        "founder_photo_url",
        "about_founder",
        "total_projects",
        "total_clients",
        "google_map_link",
        "contact_details",
        "selected_template_id",
        "is_published"
    )

    data = {
        field: getattr(website, field)
        for field in fields
    }

    # Fetch related records belonging to the website
    def get_records(model, *order):

        statement = (
            select(model)
            .where(model.website_id == website.id)
            .order_by(*order)
        )

        return db.scalars(statement).all()

    # Services
    data["services"] = [
        {
            "title": row.title,
            "description": row.description
        }
        for row in get_records(
            BusinessService,
            BusinessService.sort_order,
            BusinessService.id
        )
    ]

    # Portfolio projects
    data["portfolio"] = [
        {
            "title": row.title,
            "description": row.description,
            "image_url": row.image_url,
            "project_link": row.project_link
        }
        for row in get_records(
            BusinessPortfolio,
            BusinessPortfolio.sort_order,
            BusinessPortfolio.id
        )
    ]

    # Gallery images
    data["gallery_urls"] = [
        row.image_url
        for row in get_records(
            BusinessGalleryImage,
            BusinessGalleryImage.sort_order,
            BusinessGalleryImage.id
        )
    ]

    # Customer reviews
    data["reviews"] = [
        {
            "client_name": row.client_name,
            "role_or_company": row.role_or_company,
            "rating": row.rating,
            "comment": row.comment
        }
        for row in get_records(
            BusinessReview,
            BusinessReview.id
        )
    ]

    return data