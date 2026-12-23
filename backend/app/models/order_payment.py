# """
# OrderPayment SQLAlchemy Model (app/models/order_payment.py)
# Owner: Member 4 (Database & Deployment)

# Table: `orders_payments` (Section 3.3 Database Schema Design)
# Columns:
# - `id`: Integer, Primary Key, auto-increment
# - `user_id`: Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
# - `website_id`: Integer, ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False
# - `template_id`: Integer, ForeignKey("templates.id"), nullable=False
# - `amount`: Integer, nullable=False (999, 1999, 2999, or 3999)
# - `payment_status`: String(30), nullable=False, default="pending" ("pending" | "paid" | "failed")
# - `transaction_ref`: String(120), nullable=False, UNIQUE (mock/sandbox transaction ID)
# - `created_at`: DateTime, server_default=func.now()

# TODO: Define `OrderPayment(Base)` SQLAlchemy model. Ensure `payment_status == "paid"`
# is checked before enabling any public `/site/{slug}` URL.
# """

from sqlalchemy import (
    Column, Integer, String, DateTime,
    ForeignKey, CheckConstraint
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.core.database import Base


class OrderPayment(Base):
    __tablename__ = "orders_payments"

    __table_args__ = (
        CheckConstraint(
            "amount IN (999, 1999, 2999, 3999)",
            name="check_payment_amount"
        ),
        CheckConstraint(
            "payment_status IN ('pending', 'paid', 'failed')",
            name="check_payment_status"
        ),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        index=True
    )

    website_id = Column(
        Integer,
        ForeignKey("business_profiles.id"),
        nullable=False,
        index=True
    )

    template_id = Column(
        Integer,
        ForeignKey("templates.id"),
        nullable=False
    )

    amount = Column(Integer, nullable=False)

    payment_status = Column(
        String(30),
        default="pending",
        nullable=False
    )

    transaction_ref = Column(
        String(120),
        unique=True,
        nullable=False
    )

    created_at = Column(
        DateTime,
        server_default=func.now(),
        nullable=False
    )

    user = relationship(
        "User",
        back_populates="orders"
    )

    website = relationship(
        "BusinessProfile",
        back_populates="orders"
    )

    template = relationship(
        "Template",
        back_populates="orders"
    )