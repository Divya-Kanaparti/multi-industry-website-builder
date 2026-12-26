from datetime import datetime
from typing import Any
from sqlalchemy import Boolean, CheckConstraint, DateTime, ForeignKey, Integer, JSON, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class BusinessProfile(Base):
    __tablename__ = "business_profiles"
    __table_args__ = (CheckConstraint("total_projects >= 0", name="ck_business_total_projects_nonnegative"), CheckConstraint("total_clients >= 0", name="ck_business_total_clients_nonnegative"), CheckConstraint("is_published = 0 OR slug IS NOT NULL", name="ck_business_published_requires_slug"))
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), unique=True, index=True, nullable=False)
    company_name: Mapped[str] = mapped_column(String(200), nullable=False)
    tagline: Mapped[str | None] = mapped_column(String(300))
    industry: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    about_company: Mapped[str | None] = mapped_column(Text)
    logo_url: Mapped[str | None] = mapped_column(String(2048))
    founder_photo_url: Mapped[str | None] = mapped_column(String(2048))
    founder_bio: Mapped[str | None] = mapped_column(Text)
    total_projects: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    total_clients: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    phone: Mapped[str | None] = mapped_column(String(40))
    email: Mapped[str | None] = mapped_column(String(320))
    address: Mapped[str | None] = mapped_column(String(500))
    google_map_url: Mapped[str | None] = mapped_column(String(2048))
    social_media_links: Mapped[dict[str, Any]] = mapped_column(JSON, nullable=False, default=dict)
    slug: Mapped[str | None] = mapped_column(String(180), unique=True, index=True)
    theme_id: Mapped[int | None] = mapped_column(ForeignKey("industry_themes.id", ondelete="SET NULL"), index=True)
    is_published: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False, server_default="0")
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    user: Mapped["User"] = relationship(back_populates="business_profile")
    theme: Mapped["IndustryTheme | None"] = relationship(back_populates="business_profiles")
    services: Mapped[list["Service"]] = relationship(back_populates="business", cascade="all, delete-orphan", passive_deletes=True)
    projects: Mapped[list["PortfolioProject"]] = relationship(back_populates="business", cascade="all, delete-orphan", passive_deletes=True)
    gallery_images: Mapped[list["GalleryImage"]] = relationship(back_populates="business", cascade="all, delete-orphan", passive_deletes=True)
    reviews: Mapped[list["Review"]] = relationship(back_populates="business", cascade="all, delete-orphan", passive_deletes=True)
    payments: Mapped[list["OrderPayment"]] = relationship(back_populates="business", passive_deletes=True)
