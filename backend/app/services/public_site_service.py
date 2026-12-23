# """
# Public Published Site Service (app/services/public_site_service.py)
# Owner: Member 3 (Backend & APIs)

# TODO: What to implement in this file:
# 1. `get_published_site_by_slug(db: Session, slug: str) -> PublicSiteResponse`:
#    - Query `BusinessProfile` where `BusinessProfile.slug == slug` (eager-loading services, portfolio, gallery, reviews).
#    - CRITICAL EDGE CASE (Page 4 - Unpaid Access):
#      Verify BOTH `website.is_published is True` AND a paid `OrderPayment` exists (`payment_status == "paid"`).
#      If not found or unpaid/unpublished, raise `HTTPException(status_code=404, detail="Site Not Published")`
#      — NEVER leak draft client data!
#    - Load selected `Template` (`website.selected_template_id`) and `IndustryTheme` (`website.industry`).
#    - Return `PublicSiteResponse`.
# """
from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.business_profile import BusinessProfile
from app.models.order_payment import OrderPayment
from app.models.template import Template
from app.models.industry_theme import IndustryTheme

from app.schemas.website import BusinessProfileCreate
from app.services.website_projection import website_data


def get_public_site(
    db: Session,
    slug: str
) -> dict:

    # 1. Retrieve only published websites
    website = db.scalars(
        select(BusinessProfile)
        .where(
            BusinessProfile.slug == slug,
            BusinessProfile.is_published.is_(True)
        )
    ).first()

    if website is None:

        raise HTTPException(
            status_code=404,
            detail="Site Not Published"
        )

    # 2. Verify selected template
    if website.selected_template_id is None:

        raise HTTPException(
            status_code=404,
            detail="Site Not Published"
        )

    # 3. Verify successful payment
    paid_order = db.scalars(
        select(OrderPayment)
        .where(
            OrderPayment.website_id == website.id,
            OrderPayment.user_id == website.user_id,
            OrderPayment.template_id
            == website.selected_template_id,
            OrderPayment.payment_status == "paid"
        )
        .limit(1)
    ).first()

    if paid_order is None:

        raise HTTPException(
            status_code=404,
            detail="Site Not Published"
        )

    # 4. Retrieve purchased template
    template = db.get(
        Template,
        website.selected_template_id
    )

    # 5. Retrieve website industry theme
    industry_theme = db.scalars(
        select(IndustryTheme)
        .where(
            IndustryTheme.industry_key == website.industry
        )
    ).first()

    if template is None or industry_theme is None:

        raise HTTPException(
            status_code=404,
            detail="Site Not Published"
        )

    # 6. Collect complete business information
    data = website_data(db, website)

    # 7. Validate selected tier
    tier_name = template.tier_name.strip().lower()

    allowed_tiers = {
        "basic",
        "standard",
        "professional",
        "premium"
    }

    if tier_name not in allowed_tiers:

        raise HTTPException(
            status_code=404,
            detail="Site Not Published"
        )

    # 8. Restrict sections according to the purchased tier

    # Basic does not include founder profile,
    # statistics or Google Maps
    if tier_name == "basic":

        data["founder_photo_url"] = None
        data["about_founder"] = None
        data["total_projects"] = 0
        data["total_clients"] = 0
        data["google_map_link"] = None

    # Basic and Standard do not include
    # portfolio, gallery or testimonials
    if tier_name in ("basic", "standard"):

        data["portfolio"] = []
        data["gallery_urls"] = []
        data["reviews"] = []

    # 9. Serialize only public business information
    public_website = (
        BusinessProfileCreate
        .model_validate(data)
        .model_dump(mode="json")
    )

    public_website["slug"] = website.slug
    public_website["is_published"] = True
    public_website["selected_template_id"] = template.id

    # 10. Return public website data
    return {
        "published": True,

        "website": public_website,

        "template": {
            "id": template.id,
            "tier_name": template.tier_name,
            "price": template.price,
            "included_features": template.included_features
        },

        "industry_theme": {
            "id": industry_theme.id,
            "industry_key": industry_theme.industry_key,
            "display_name": industry_theme.display_name,
            "primary_color": industry_theme.primary_color,
            "secondary_color": industry_theme.secondary_color,
            "accent_color": industry_theme.accent_color,
            "banner_image_url": industry_theme.banner_image_url,
            "font_style": industry_theme.font_style,
            "icon_set": industry_theme.icon_set
        }
    }