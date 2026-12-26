from decimal import Decimal
from typing import Any
from sqlalchemy import JSON, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class Template(Base):
    __tablename__ = "templates"
    id: Mapped[int] = mapped_column(primary_key=True)
    tier_name: Mapped[str] = mapped_column(String(80), unique=True, index=True, nullable=False)
    price: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    included_features: Mapped[list[Any]] = mapped_column(JSON, nullable=False, default=list)
    payments: Mapped[list["OrderPayment"]] = relationship(back_populates="template", passive_deletes=True)
