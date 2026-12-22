"""
Public Published Site Service (app/services/public_site_service.py)
Owner: Member 3 (Backend & APIs)

TODO: What to implement in this file:
1. `get_published_site_by_slug(db: Session, slug: str) -> PublicSiteResponse`:
   - Query `BusinessProfile` where `BusinessProfile.slug == slug` (eager-loading services, portfolio, gallery, reviews).
   - CRITICAL EDGE CASE (Page 4 - Unpaid Access):
     Verify BOTH `website.is_published is True` AND a paid `OrderPayment` exists (`payment_status == "paid"`).
     If not found or unpaid/unpublished, raise `HTTPException(status_code=404, detail="Site Not Published")`
     — NEVER leak draft client data!
   - Load selected `Template` (`website.selected_template_id`) and `IndustryTheme` (`website.industry`).
   - Return `PublicSiteResponse`.
"""
