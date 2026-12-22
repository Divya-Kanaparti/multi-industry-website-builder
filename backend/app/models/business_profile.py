"""
BusinessProfile & Child Tables SQLAlchemy Models (app/models/business_profile.py)
Owner: Member 4 (Database & Deployment)

Main Table: `business_profiles` (Section 3.3 Database Schema Design)
Columns:
- `id`: Integer, Primary Key, auto-increment
- `user_id`: Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
- `company_name`: String(200), nullable=False
- `slug`: String(220), nullable=True, UNIQUE index (URL-safe; populated on publish/checkout)
- `tagline`: String(255), nullable=False
- `industry`: String(80), nullable=False (e.g., "hospital", "it_software", "real_estate", "restaurant")
- `about_company`: Text, nullable=False
- `logo_url`: String(500), nullable=True
- `founder_photo_url`: String(500), nullable=True
- `about_founder`: Text, nullable=True
- `total_projects`: Integer, default=0, nullable=False (non-negative)
- `total_clients`: Integer, default=0, nullable=False (non-negative)
- `google_map_link`: Text, nullable=True
- `contact_details`: JSON, nullable=False ({ phone, email, address, social_links: {...} })
- `selected_template_id`: Integer, ForeignKey("templates.id"), nullable=True
- `is_published`: Boolean, default=False, nullable=False
- `updated_at`: DateTime, server_default=func.now(), onupdate=func.now()

Normalized Child Tables (SQL requirement in Section 3.3):
- `business_services` (`BusinessService`): `id` (PK), `website_id` (FK -> business_profiles.id), `title`, `description`, `sort_order`
- `business_portfolio` (`BusinessPortfolio`): `id` (PK), `website_id` (FK), `title`, `description`, `image_url`, `project_link`, `sort_order`
- `business_gallery_images` (`BusinessGalleryImage`): `id` (PK), `website_id` (FK), `image_url`, `caption`, `sort_order`
- `business_reviews` (`BusinessReview`): `id` (PK), `website_id` (FK), `client_name`, `role_or_company`, `rating`, `comment`

TODO: Define `BusinessProfile(Base)` and the 4 normalized child SQLAlchemy models with `cascade="all, delete-orphan"`.
"""
