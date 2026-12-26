from datetime import datetime
from typing import Any

from sqlalchemy import Boolean, CheckConstraint, DateTime, ForeignKey, Integer, JSON, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base


class BusinessProfile(Base):
    __tablename__ = "business_profiles"
    __table_args__ = (
        CheckConstraint("total_projects >= 0", name="ck_business_total_projects"),
        CheckConstraint("total_clients >= 0", name="ck_business_total_clients"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    company_name: Mapped[str] = mapped_column(String(200), nullable=False)
    slug: Mapped[str | None] = mapped_column(String(220), nullable=True, unique=True, index=True)
    tagline: Mapped[str] = mapped_column(String(255), nullable=False)
    industry: Mapped[str] = mapped_column(String(80), nullable=False)
    about_company: Mapped[str] = mapped_column(Text, nullable=False)
    logo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    founder_photo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    about_founder: Mapped[str | None] = mapped_column(Text, nullable=True)
    total_projects: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    total_clients: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    google_map_link: Mapped[str | None] = mapped_column(Text, nullable=True)
    contact_details: Mapped[dict[str, Any]] = mapped_column(JSON, nullable=False)
    selected_template_id: Mapped[int | None] = mapped_column(ForeignKey("templates.id"), nullable=True, index=True)
    is_published: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False, server_default="0")
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, nullable=False, server_default=func.now(), onupdate=func.now()
    )

    user: Mapped["User"] = relationship(back_populates="business_profiles")
    selected_template: Mapped["Template | None"] = relationship(back_populates="business_profiles")
    services: Mapped[list["BusinessService"]] = relationship(
        back_populates="website", cascade="all, delete-orphan", passive_deletes=True,
        order_by="BusinessService.sort_order",
    )
    portfolio: Mapped[list["BusinessPortfolio"]] = relationship(
        back_populates="website", cascade="all, delete-orphan", passive_deletes=True,
        order_by="BusinessPortfolio.sort_order",
    )
    gallery_images: Mapped[list["BusinessGalleryImage"]] = relationship(
        back_populates="website", cascade="all, delete-orphan", passive_deletes=True,
        order_by="BusinessGalleryImage.sort_order",
    )
    reviews: Mapped[list["BusinessReview"]] = relationship(
        back_populates="website", cascade="all, delete-orphan", passive_deletes=True
    )
    orders: Mapped[list["OrderPayment"]] = relationship(
        back_populates="business_profile", cascade="all, delete", passive_deletes=True
    )


class BusinessService(Base):
    __tablename__ = "business_services"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    website_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    website: Mapped["BusinessProfile"] = relationship(back_populates="services")


class BusinessPortfolio(Base):
    __tablename__ = "business_portfolio"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    website_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    project_link: Mapped[str | None] = mapped_column(String(500), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    website: Mapped["BusinessProfile"] = relationship(back_populates="portfolio")


class BusinessGalleryImage(Base):
    __tablename__ = "business_gallery_images"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    website_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    image_url: Mapped[str] = mapped_column(String(500), nullable=False)
    caption: Mapped[str | None] = mapped_column(String(255), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0, server_default="0")
    website: Mapped["BusinessProfile"] = relationship(back_populates="gallery_images")


class BusinessReview(Base):
    __tablename__ = "business_reviews"
    __table_args__ = (CheckConstraint("rating >= 1 AND rating <= 5", name="ck_business_reviews_rating"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    website_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    client_name: Mapped[str] = mapped_column(String(150), nullable=False)
    role_or_company: Mapped[str | None] = mapped_column(String(200), nullable=True)
    rating: Mapped[int] = mapped_column(Integer, nullable=False)
    comment: Mapped[str] = mapped_column(Text, nullable=False)
    website: Mapped["BusinessProfile"] = relationship(back_populates="reviews")
