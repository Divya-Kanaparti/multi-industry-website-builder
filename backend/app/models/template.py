# """
# Template SQLAlchemy Model (app/models/template.py)
# Owner: Member 4 (Database & Deployment)

# Table: `templates` (Section 3.3 Database Schema Design)
# Columns:
# - `id`: Integer, Primary Key, auto-increment
# - `tier_name`: String(50), nullable=False, UNIQUE ("Basic", "Standard", "Professional", "Premium")
# - `price`: Integer, nullable=False (999, 1999, 2999, or 3999)
# - `included_features`: JSON, nullable=False (list of feature strings / section flags per tier)

# TODO: Define `Template(Base)` SQLAlchemy model controlling the 4 fixed price-tiered templates.
# """

from sqlalchemy import (
    Column,
    Integer,
    String,
    JSON,
    CheckConstraint
)
from sqlalchemy.orm import relationship

from app.core.database import Base


class Template(Base):

    __tablename__ = "templates"

    __table_args__ = (
        CheckConstraint(
            """
            (tier_name = 'Basic' AND price = 999)
            OR
            (tier_name = 'Standard' AND price = 1999)
            OR
            (tier_name = 'Professional' AND price = 2999)
            OR
            (tier_name = 'Premium' AND price = 3999)
            """,
            name="check_template_tier_price"
        ),
    )

    id = Column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    tier_name = Column(
        String(50),
        unique=True,
        nullable=False
    )

    price = Column(
        Integer,
        nullable=False
    )

    included_features = Column(
        JSON,
        nullable=False,
        default=list
    )

    business_profiles = relationship(
        "BusinessProfile",
        back_populates="selected_template"
    )

    orders = relationship(
        "OrderPayment",
        back_populates="template"
    )