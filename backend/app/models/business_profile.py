# """
# BusinessProfile & Child Tables SQLAlchemy Models (app/models/business_profile.py)
# Owner: Member 4 (Database & Deployment)

# Main Table: `business_profiles` (Section 3.3 Database Schema Design)
# Columns:
# - `id`: Integer, Primary Key, auto-increment
# - `user_id`: Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
# - `company_name`: String(200), nullable=False
# - `slug`: String(220), nullable=True, UNIQUE index (URL-safe; populated on publish/checkout)
# - `tagline`: String(255), nullable=False
# - `industry`: String(80), nullable=False (e.g., "hospital", "it_software", "real_estate", "restaurant")
# - `about_company`: Text, nullable=False
# - `logo_url`: String(500), nullable=True
# - `founder_photo_url`: String(500), nullable=True
# - `about_founder`: Text, nullable=True
# - `total_projects`: Integer, default=0, nullable=False (non-negative)
# - `total_clients`: Integer, default=0, nullable=False (non-negative)
# - `google_map_link`: Text, nullable=True
# - `contact_details`: JSON, nullable=False ({ phone, email, address, social_links: {...} })
# - `selected_template_id`: Integer, ForeignKey("templates.id"), nullable=True
# - `is_published`: Boolean, default=False, nullable=False
# - `updated_at`: DateTime, server_default=func.now(), onupdate=func.now()

# Normalized Child Tables (SQL requirement in Section 3.3):
# - `business_services` (`BusinessService`): `id` (PK), `website_id` (FK -> business_profiles.id), `title`, `description`, `sort_order`
# - `business_portfolio` (`BusinessPortfolio`): `id` (PK), `website_id` (FK), `title`, `description`, `image_url`, `project_link`, `sort_order`
# - `business_gallery_images` (`BusinessGalleryImage`): `id` (PK), `website_id` (FK), `image_url`, `caption`, `sort_order`
# - `business_reviews` (`BusinessReview`): `id` (PK), `website_id` (FK), `client_name`, `role_or_company`, `rating`, `comment`

# TODO: Define `BusinessProfile(Base)` and the 4 normalized child SQLAlchemy models with `cascade="all, delete-orphan"`.
# """

from sqlalchemy import (
    Column, Integer, String, Text, Boolean,
    DateTime, ForeignKey, JSON, CheckConstraint
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.core.database import Base


class BusinessProfile(Base):
    __tablename__ = "business_profiles"

    __table_args__ = (
        CheckConstraint("total_projects >= 0"),
        CheckConstraint("total_clients >= 0"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    company_name = Column(String(200), nullable=False)
    slug = Column(String(220), unique=True, nullable=True)
    tagline = Column(String(255), nullable=False)

    industry = Column(String(80), nullable=False)
    about_company = Column(Text, nullable=False)

    logo_url = Column(String(500), nullable=True)
    founder_photo_url = Column(String(500), nullable=True)
    about_founder = Column(Text, nullable=True)

    total_projects = Column(Integer, default=0, nullable=False)
    total_clients = Column(Integer, default=0, nullable=False)

    google_map_link = Column(Text, nullable=True)
    contact_details = Column(JSON, nullable=False)

    selected_template_id = Column(
        Integer,
        ForeignKey("templates.id"),
        nullable=True
    )

    is_published = Column(
        Boolean,
        default=False,
        nullable=False
    )

    updated_at = Column(
        DateTime,
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )

    user = relationship(
        "User", back_populates="business_profiles"
    )

    selected_template = relationship(
        "Template", back_populates="business_profiles"
    )

    services = relationship(
        "BusinessService",
        back_populates="website",
        cascade="all, delete-orphan"
    )

    portfolio = relationship(
        "BusinessPortfolio",
        back_populates="website",
        cascade="all, delete-orphan"
    )

    gallery_images = relationship(
        "BusinessGalleryImage",
        back_populates="website",
        cascade="all, delete-orphan"
    )

    reviews = relationship(
        "BusinessReview",
        back_populates="website",
        cascade="all, delete-orphan"
    )

    orders = relationship(
        "OrderPayment",
        back_populates="website"
    )

    @property
    def gallery_urls(self):
        return [
            image.image_url
            for image in sorted(
                self.gallery_images,
                key=lambda item: item.sort_order
            )
        ]


class BusinessService(Base):
    __tablename__ = "business_services"

    id = Column(Integer, primary_key=True, autoincrement=True)

    website_id = Column(
        Integer,
        ForeignKey("business_profiles.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    sort_order = Column(Integer, default=0, nullable=False)

    website = relationship(
        "BusinessProfile", back_populates="services"
    )


class BusinessPortfolio(Base):
    __tablename__ = "business_portfolio"

    id = Column(Integer, primary_key=True, autoincrement=True)

    website_id = Column(
        Integer,
        ForeignKey("business_profiles.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=True)
    project_link = Column(String(500), nullable=True)
    sort_order = Column(Integer, default=0, nullable=False)

    website = relationship(
        "BusinessProfile", back_populates="portfolio"
    )


class BusinessGalleryImage(Base):
    __tablename__ = "business_gallery_images"

    id = Column(Integer, primary_key=True, autoincrement=True)

    website_id = Column(
        Integer,
        ForeignKey("business_profiles.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    image_url = Column(String(500), nullable=False)
    caption = Column(String(255), nullable=True)
    sort_order = Column(Integer, default=0, nullable=False)

    website = relationship(
        "BusinessProfile", back_populates="gallery_images"
    )


class BusinessReview(Base):
    __tablename__ = "business_reviews"

    __table_args__ = (
        CheckConstraint(
            "rating >= 1 AND rating <= 5",
            name="check_review_rating"
        ),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)

    website_id = Column(
        Integer,
        ForeignKey("business_profiles.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    client_name = Column(String(120), nullable=False)
    role_or_company = Column(String(200), nullable=True)
    rating = Column(Integer, nullable=False)
    comment = Column(Text, nullable=False)

    website = relationship(
        "BusinessProfile", back_populates="reviews"
    )