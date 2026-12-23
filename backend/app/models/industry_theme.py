# """
# IndustryTheme SQLAlchemy Model (app/models/industry_theme.py)
# Owner: Member 4 (Database & Deployment)

# Table: `industry_themes` (Section 3.3 Database Schema Design)
# Columns:
# - `id`: Integer, Primary Key, auto-increment
# - `industry_key`: String(80), nullable=False, UNIQUE (must include "hospital", plus "it_software", "real_estate", "restaurant")
# - `display_name`: String(120), nullable=False (e.g., "Hospital / Healthcare")
# - `primary_color`: String(20), nullable=False
# - `secondary_color`: String(20), nullable=False
# - `accent_color`: String(20), nullable=False
# - `banner_image_url`: String(500), nullable=False
# - `font_style`: String(120), nullable=False
# - `icon_set`: JSON, nullable=False

# TODO: Define `IndustryTheme(Base)` SQLAlchemy model.
# """

from sqlalchemy import Column, Integer, String, JSON
from app.core.database import Base


class IndustryTheme(Base):
    __tablename__ = "industry_themes"

    id = Column(Integer, primary_key=True, autoincrement=True)

    industry_key = Column(
        String(80),
        unique=True,
        nullable=False
    )

    display_name = Column(String(120), nullable=False)

    primary_color = Column(String(20), nullable=False)
    secondary_color = Column(String(20), nullable=False)
    accent_color = Column(String(20), nullable=False)

    banner_image_url = Column(String(500), nullable=False)

    font_style = Column(String(120), nullable=False)

    icon_set = Column(JSON, nullable=False, default=list)