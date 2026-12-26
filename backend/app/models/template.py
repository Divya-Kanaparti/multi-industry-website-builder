from sqlalchemy import Integer, JSON, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base


class Template(Base):
    __tablename__ = "templates"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    tier_name: Mapped[str] = mapped_column(String(50), nullable=False, unique=True)
    price: Mapped[int] = mapped_column(Integer, nullable=False)
    included_features: Mapped[list[str]] = mapped_column(JSON, nullable=False)

    business_profiles: Mapped[list["BusinessProfile"]] = relationship(
        back_populates="selected_template", passive_deletes="all"
    )
    orders: Mapped[list["OrderPayment"]] = relationship(
        back_populates="template", passive_deletes="all"
    )
