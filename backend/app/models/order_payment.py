from datetime import datetime

from sqlalchemy import CheckConstraint, DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base


class OrderPayment(Base):
    __tablename__ = "orders_payments"
    __table_args__ = (
        CheckConstraint("payment_status IN ('pending', 'paid', 'failed')", name="ck_orders_payments_status"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    website_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    template_id: Mapped[int] = mapped_column(ForeignKey("templates.id"), nullable=False, index=True)
    amount: Mapped[int] = mapped_column(Integer, nullable=False)
    payment_status: Mapped[str] = mapped_column(String(30), nullable=False, default="pending", server_default="pending")
    transaction_ref: Mapped[str] = mapped_column(String(120), nullable=False, unique=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, nullable=False, server_default=func.now())

    user: Mapped["User"] = relationship(back_populates="orders")
    business_profile: Mapped["BusinessProfile"] = relationship(back_populates="orders")
    template: Mapped["Template"] = relationship(back_populates="orders")
