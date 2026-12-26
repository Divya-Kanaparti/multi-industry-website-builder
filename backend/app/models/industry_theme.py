from sqlalchemy import Integer, JSON, String
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base


class IndustryTheme(Base):
    __tablename__ = "industry_themes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    industry_key: Mapped[str] = mapped_column(String(80), nullable=False, unique=True)
    display_name: Mapped[str] = mapped_column(String(120), nullable=False)
    primary_color: Mapped[str] = mapped_column(String(20), nullable=False)
    secondary_color: Mapped[str] = mapped_column(String(20), nullable=False)
    accent_color: Mapped[str] = mapped_column(String(20), nullable=False)
    banner_image_url: Mapped[str] = mapped_column(String(500), nullable=False)
    font_style: Mapped[str] = mapped_column(String(120), nullable=False)
    icon_set: Mapped[dict] = mapped_column(JSON, nullable=False)
