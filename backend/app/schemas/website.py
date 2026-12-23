# """
# Business Profile Pydantic Schemas (app/schemas/website.py)
# Owner: Member 3 (Backend & APIs)

# TODO: Define Pydantic v2 schemas with input validation (Step 2 requirements):
# 1. `ServiceItem`: `title` (required), `description` (required).
# 2. `PortfolioItem`: `title` (required), `description`, `image_url` (optional), `project_link` (optional).
# 3. `GalleryImageItem`: `image_url` (required), `caption` (optional).
# 4. `ReviewItem`: `client_name` (required), `role_or_company` (optional), `rating` (1-5), `comment` (required).
# 5. `ContactDetails`:
#    - `phone`: validate phone format (`field_validator`)
#    - `email`: `EmailStr`
#    - `address`: required non-empty string
#    - `social_links`: optional dict (`facebook`, `instagram`, `linkedin`, `twitter`, `website`)
# 6. `BusinessProfileCreate` & `BusinessProfileUpdate`:
#    - `company_name`, `tagline`, `industry`, `about_company`
#    - `logo_url`, `founder_photo_url`, `about_founder`
#    - `total_projects: int = Field(ge=0)` (non-negative integer!)
#    - `total_clients: int = Field(ge=0)` (non-negative integer!)
#    - `google_map_link: str | None = None`
#    - `contact_details: ContactDetails`
#    - `services: list[ServiceItem] = []`
#    - `portfolio: list[PortfolioItem] = []`
#    - `gallery_urls: list[str] = []`
#    - `reviews: list[ReviewItem] = []`
# 7. `BusinessProfileOut` (`from_attributes=True`).
# """

from pydantic import (
    BaseModel,
    EmailStr,
    Field,
    ConfigDict,
    field_validator
)


# 1. Service schema
class ServiceItem(BaseModel):

    title: str = Field(min_length=1)
    description: str = Field(min_length=1)


# 2. Portfolio schema
class PortfolioItem(BaseModel):

    title: str = Field(min_length=1)
    description: str | None = None
    image_url: str | None = None
    project_link: str | None = None


# 3. Gallery schema
class GalleryImageItem(BaseModel):

    image_url: str
    caption: str | None = None


# 4. Review schema
class ReviewItem(BaseModel):

    client_name: str = Field(min_length=1)
    role_or_company: str | None = None
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=1)


# 5. Contact details schema
class ContactDetails(BaseModel):

    phone: str
    email: EmailStr
    address: str = Field(min_length=1)
    social_links: dict[str, str] | None = None

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:

        cleaned = value.strip().replace(
            " ", ""
        ).replace("-", "")

        digits = cleaned[1:] if cleaned.startswith("+") else cleaned

        if not digits.isascii() or not digits.isdigit():
            raise ValueError("Invalid phone number format")

        if not 10 <= len(digits) <= 15:
            raise ValueError(
                "Phone number must contain 10 to 15 digits"
            )

        return cleaned

    @field_validator("social_links")
    @classmethod
    def validate_social_links(cls, value):

        if value is not None:

            allowed = {
                "facebook",
                "instagram",
                "linkedin",
                "twitter",
                "website"
            }

            invalid = set(value.keys()) - allowed

            if invalid:
                raise ValueError(
                    f"Unsupported social links: {', '.join(invalid)}"
                )

        return value


# 6. Business profile creation schema
class BusinessProfileCreate(BaseModel):

    company_name: str = Field(min_length=1, max_length=200)

    tagline: str = Field(min_length=1, max_length=255)

    industry: str = Field(min_length=1, max_length=80)

    about_company: str = Field(min_length=1)

    logo_url: str | None = None
    founder_photo_url: str | None = None
    about_founder: str | None = None

    total_projects: int = Field(
        default=0,
        ge=0
    )

    total_clients: int = Field(
        default=0,
        ge=0
    )

    google_map_link: str | None = None

    contact_details: ContactDetails

    services: list[ServiceItem] = Field(
        default_factory=list
    )

    portfolio: list[PortfolioItem] = Field(
        default_factory=list
    )

    gallery_urls: list[str] = Field(
        default_factory=list
    )

    reviews: list[ReviewItem] = Field(
        default_factory=list
    )


# 7. Business profile update schema
class BusinessProfileUpdate(BaseModel):

    company_name: str | None = Field(
        default=None,
        min_length=1,
        max_length=200
    )

    tagline: str | None = Field(
        default=None,
        min_length=1,
        max_length=255
    )

    industry: str | None = Field(
        default=None,
        min_length=1,
        max_length=80
    )

    about_company: str | None = Field(
        default=None,
        min_length=1
    )

    logo_url: str | None = None
    founder_photo_url: str | None = None
    about_founder: str | None = None

    total_projects: int | None = Field(
        default=None,
        ge=0
    )

    total_clients: int | None = Field(
        default=None,
        ge=0
    )

    google_map_link: str | None = None

    contact_details: ContactDetails | None = None

    services: list[ServiceItem] | None = None
    portfolio: list[PortfolioItem] | None = None
    gallery_urls: list[str] | None = None
    reviews: list[ReviewItem] | None = None

    @field_validator(
        "company_name",
        "tagline",
        "industry",
        "about_company",
        "total_projects",
        "total_clients",
        "contact_details"
    )
    @classmethod
    def reject_null_required_fields(cls, value):

        if value is None:
            raise ValueError("This field cannot be null")

        return value


# 8. Business profile response schema
class BusinessProfileOut(BusinessProfileCreate):

    id: int
    user_id: int

    slug: str | None = None

    is_published: bool = False

    selected_template_id: int | None = None

    model_config = ConfigDict(
        from_attributes=True
    )