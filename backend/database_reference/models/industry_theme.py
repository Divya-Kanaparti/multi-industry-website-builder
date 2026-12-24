from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class IndustryTheme(Base):
    __tablename__ = "industry_themes"
    id: Mapped[int] = mapped_column(primary_key=True)
    industry_key: Mapped[str] = mapped_column(String(80), unique=True, index=True, nullable=False)
    primary_color: Mapped[str] = mapped_column(String(16), nullable=False)
    secondary_color: Mapped[str] = mapped_column(String(16), nullable=False)
    accent_color: Mapped[str] = mapped_column(String(16), nullable=False)
    banner_image_url: Mapped[str | None] = mapped_column(String(2048))
    font_style: Mapped[str] = mapped_column(String(80), nullable=False)
    icon_style: Mapped[str] = mapped_column(String(80), nullable=False)
    business_profiles: Mapped[list["BusinessProfile"]] = relationship(back_populates="theme")
