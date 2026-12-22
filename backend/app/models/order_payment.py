"""
OrderPayment SQLAlchemy Model (app/models/order_payment.py)
Owner: Member 4 (Database & Deployment)

Table: `orders_payments` (Section 3.3 Database Schema Design)
Columns:
- `id`: Integer, Primary Key, auto-increment
- `user_id`: Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
- `website_id`: Integer, ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False
- `template_id`: Integer, ForeignKey("templates.id"), nullable=False
- `amount`: Integer, nullable=False (999, 1999, 2999, or 3999)
- `payment_status`: String(30), nullable=False, default="pending" ("pending" | "paid" | "failed")
- `transaction_ref`: String(120), nullable=False, UNIQUE (mock/sandbox transaction ID)
- `created_at`: DateTime, server_default=func.now()

TODO: Define `OrderPayment(Base)` SQLAlchemy model. Ensure `payment_status == "paid"`
is checked before enabling any public `/site/{slug}` URL.
"""
