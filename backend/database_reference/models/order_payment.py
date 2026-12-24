from datetime import datetime
from decimal import Decimal
from sqlalchemy import CheckConstraint, DateTime, ForeignKey, Index, Numeric, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class OrderPayment(Base):
    __tablename__ = "order_payments"
    __table_args__ = (CheckConstraint("amount >= 0", name="ck_payment_amount_nonnegative"), CheckConstraint("payment_status IN ('pending', 'paid', 'failed', 'refunded', 'cancelled')", name="ck_payment_status_valid"), Index("ix_order_payments_status_created", "payment_status", "created_at"))
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="RESTRICT"), index=True, nullable=False)
    website_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="RESTRICT"), index=True, nullable=False)
    template_id: Mapped[int] = mapped_column(ForeignKey("templates.id", ondelete="RESTRICT"), index=True, nullable=False)
    amount: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    payment_status: Mapped[str] = mapped_column(String(20), nullable=False, default="pending", server_default="pending")
    transaction_ref: Mapped[str | None] = mapped_column(String(255), unique=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    user: Mapped["User"] = relationship(back_populates="payments")
    business: Mapped["BusinessProfile"] = relationship(back_populates="payments")
    template: Mapped["Template"] = relationship(back_populates="payments")
