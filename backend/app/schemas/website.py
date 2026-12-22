"""
Business Profile Pydantic Schemas (app/schemas/website.py)
Owner: Member 3 (Backend & APIs)

TODO: Define Pydantic v2 schemas with input validation (Step 2 requirements):
1. `ServiceItem`: `title` (required), `description` (required).
2. `PortfolioItem`: `title` (required), `description`, `image_url` (optional), `project_link` (optional).
3. `GalleryImageItem`: `image_url` (required), `caption` (optional).
4. `ReviewItem`: `client_name` (required), `role_or_company` (optional), `rating` (1-5), `comment` (required).
5. `ContactDetails`:
   - `phone`: validate phone format (`field_validator`)
   - `email`: `EmailStr`
   - `address`: required non-empty string
   - `social_links`: optional dict (`facebook`, `instagram`, `linkedin`, `twitter`, `website`)
6. `BusinessProfileCreate` & `BusinessProfileUpdate`:
   - `company_name`, `tagline`, `industry`, `about_company`
   - `logo_url`, `founder_photo_url`, `about_founder`
   - `total_projects: int = Field(ge=0)` (non-negative integer!)
   - `total_clients: int = Field(ge=0)` (non-negative integer!)
   - `google_map_link: str | None = None`
   - `contact_details: ContactDetails`
   - `services: list[ServiceItem] = []`
   - `portfolio: list[PortfolioItem] = []`
   - `gallery_urls: list[str] = []`
   - `reviews: list[ReviewItem] = []`
7. `BusinessProfileOut` (`from_attributes=True`).
"""
