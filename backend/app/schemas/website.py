
from pydantic import BaseModel, EmailStr, Field, ConfigDict, field_validator, model_validator


# 1. Service schema
class ServiceItem(BaseModel):
    title: str = Field(min_length=1)
    description: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)

# 2. Portfolio schema
class PortfolioItem(BaseModel):
    title: str = Field(min_length=1)
    description: str | None = None
    image_url: str | None = None
    project_link: str | None = None

    model_config = ConfigDict(from_attributes=True)

# 3. Gallery schema
class GalleryImageItem(BaseModel):
    image_url: str
    caption: str | None = None

    model_config = ConfigDict(from_attributes=True)

# 4. Review schema
class ReviewItem(BaseModel):
    client_name: str = Field(min_length=1)
    role_or_company: str | None = None
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)

# 5. Contact details schema
class ContactDetails(BaseModel):
    phone: str
    email: EmailStr
    address: str = Field(min_length=1)
    social_links: dict[str, str] | None = None

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        cleaned = value.strip().replace(" ", "").replace("-", "")

        if not cleaned.lstrip("+").isdigit():
            raise ValueError("Invalid phone number format")

        if not 10 <= len(cleaned.lstrip("+")) <= 15:
            raise ValueError("Phone number must contain 10 to 15 digits")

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
    company_name: str = Field(min_length=1)
    tagline: str = Field(min_length=1)
    industry: str = Field(min_length=1)
    about_company: str = Field(min_length=1)

    logo_url: str | None = None
    founder_photo_url: str | None = None
    about_founder: str | None = None

    total_projects: int = Field(default=0, ge=0)
    total_clients: int = Field(default=0, ge=0)

    google_map_link: str | None = None
    contact_details: ContactDetails

    services: list[ServiceItem] = Field(default_factory=list)
    portfolio: list[PortfolioItem] = Field(default_factory=list)
    gallery_images: list[GalleryImageItem] = Field(default_factory=list)
    reviews: list[ReviewItem] = Field(default_factory=list)


# 7. Business profile update schema
class BusinessProfileUpdate(BaseModel):
    company_name: str | None = Field(default=None, min_length=1)
    tagline: str | None = Field(default=None, min_length=1)
    industry: str | None = Field(default=None, min_length=1)
    about_company: str | None = Field(default=None, min_length=1)

    logo_url: str | None = None
    founder_photo_url: str | None = None
    about_founder: str | None = None

    total_projects: int | None = Field(default=None, ge=0)
    total_clients: int | None = Field(default=None, ge=0)

    google_map_link: str | None = None
    contact_details: ContactDetails | None = None

    services: list[ServiceItem] | None = None
    portfolio: list[PortfolioItem] | None = None
    gallery_images: list[GalleryImageItem] | None = None
    reviews: list[ReviewItem] | None = None

    @model_validator(mode="after")
    def validate_non_nullable_fields(self):
        required_fields = {
            "company_name",
            "tagline",
            "industry",
            "about_company",
            "contact_details",
            "total_projects",
            "total_clients"
        }

        for field in required_fields:
            if field in self.model_fields_set and getattr(self, field) is None:
                raise ValueError(f"{field} cannot be null")

        return self

# 8. Business profile response schema
# Additional fields must match Member 4's database model.
class BusinessProfileOut(BusinessProfileCreate):
    id: int
    user_id: int
    slug: str | None = None

    model_config = ConfigDict(from_attributes=True)
