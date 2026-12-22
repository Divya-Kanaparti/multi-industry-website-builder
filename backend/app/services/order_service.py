"""
Order Checkout & Publishing Service (app/services/order_service.py)
Owner: Member 3 (Backend & APIs)

TODO: What to implement in this file:
1. `process_mock_checkout(db: Session, user_id: int, payload: CheckoutRequest) -> CheckoutResponse`:
   - Fetch `BusinessProfile` (`payload.website_id`) -> verify exists & `user_id` owns it.
   - Fetch `Template` (`payload.template_id`) -> verify exists (price 999 / 1999 / 2999 / 3999).
   - Record mock/sandbox payment in `orders_payments`:
     - `amount = template.price`
     - `payment_status = "paid"`
     - `transaction_ref = f"TXN_MOCK_{uuid4().hex[:10].upper()}"`
   - Generate collision-free unique slug if not already assigned (or update if needed):
     `slug = generate_unique_slug(db, website.company_name, exclude_website_id=website.id)`
   - Update `website`:
     - `website.slug = slug`
     - `website.selected_template_id = template.id`
     - `website.is_published = True`
   - Commit transaction atomically and return `{ order, slug, live_url: f"/site/{slug}", website }`.
"""
