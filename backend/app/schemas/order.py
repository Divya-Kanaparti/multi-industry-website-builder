"""
Order Checkout & Public Site Schemas (app/schemas/order.py)
Owner: Member 3 (Backend & APIs)

TODO: Define Pydantic v2 schemas:
1. `CheckoutRequest`: `website_id: int`, `template_id: int`, `payment_method: str = "mock_sandbox"`.
2. `OrderPaymentOut`: `id`, `website_id`, `template_id`, `amount`, `payment_status`, `transaction_ref`, `created_at`.
3. `CheckoutResponse`: `order: OrderPaymentOut`, `slug: str`, `live_url: str`, `website: BusinessProfileOut`.
4. `PublicSiteResponse`: `published: bool`, `website: BusinessProfileOut`, `template: TemplateOut`, `industry_theme: IndustryThemeOut`.
"""
