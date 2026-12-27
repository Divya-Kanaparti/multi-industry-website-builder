
# """Environment-based application settings."""

# from pathlib import Path

# from pydantic import Field
# from pydantic_settings import BaseSettings, SettingsConfigDict


# class Settings(BaseSettings):
#     model_config = SettingsConfigDict(
#         env_file=Path(__file__).resolve().parents[2] / ".env",
#         env_file_encoding="utf-8",
#         extra="ignore",
#         hide_input_in_errors=True,
#     )

#     # Application settings
#     APP_ENV: str = "development"
#     PORT: int = 8000
#     CLIENT_URL: str = "http://localhost:5173"

#     # Database settings
#     DATABASE_URL: str = Field(min_length=1, repr=False)

#     # JWT settings
#     JWT_SECRET: str | None = Field(default=None, repr=False)
#     JWT_ALGORITHM: str = "HS256"
#     JWT_EXPIRE_MINUTES: int = 60

#     # Google OAuth settings
#     GOOGLE_CLIENT_ID: str | None = None

#     # Cloudinary settings
#     CLOUDINARY_CLOUD_NAME: str | None = None
#     CLOUDINARY_API_KEY: str | None = Field(
#         default=None, repr=False
#     )
#     CLOUDINARY_API_SECRET: str | None = Field(
#         default=None, repr=False
#     )

#     # Payment settings
#     PAYMENT_MODE: str = "mock"

#     # Email SMTP settings
#     SMTP_HOST: str = "smtp.gmail.com"
#     SMTP_PORT: int = 587
#     SMTP_USERNAME: str | None = Field(
#         default=None, repr=False
#     )
#     SMTP_PASSWORD: str | None = Field(
#         default=None, repr=False
#     )
#     SMTP_FROM_EMAIL: str | None = None
#     SMTP_FROM_NAME: str = "SiteForge"
#     SMTP_TIMEOUT_SECONDS: int = Field(default=15, ge=1, le=60)

#     # Password recovery settings
#     PASSWORD_RESET_SECRET: str | None = Field(
#         default=None, min_length=32, repr=False
#     )
#     OTP_EXPIRE_MINUTES: int = 5
#     OTP_MAX_ATTEMPTS: int = 5
#     OTP_RESEND_SECONDS: int = 60
#     OTP_MAX_REQUESTS_PER_HOUR: int = 5
#     RESET_TOKEN_EXPIRE_MINUTES: int = 10


# settings = Settings()


"""Environment-based application settings."""

from pathlib import Path
from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=Path(__file__).resolve().parents[2] / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
        hide_input_in_errors=True,
    )

    # Application settings
    APP_ENV: str = "development"
    PORT: int = 8000
    CLIENT_URL: str = "http://localhost:5173"

    # Database settings
    DATABASE_URL: str = Field(min_length=1, repr=False)

    # JWT settings
    JWT_SECRET: str | None = Field(
        default=None, repr=False
    )
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 60

    # Google OAuth settings
    GOOGLE_CLIENT_ID: str | None = None

    # Cloudinary settings
    CLOUDINARY_CLOUD_NAME: str | None = None

    CLOUDINARY_API_KEY: str | None = Field(
        default=None, repr=False
    )

    CLOUDINARY_API_SECRET: str | None = Field(
        default=None, repr=False
    )

    # Payment settings
    PAYMENT_MODE: str = "mock"

    # Email provider selection
    # smtp = Local Gmail SMTP
    # brevo = HTTPS Email API for deployment

    EMAIL_PROVIDER: Literal["smtp", "brevo"] = "smtp"

    # Email SMTP settings
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587

    SMTP_USERNAME: str | None = Field(
        default=None, repr=False
    )

    SMTP_PASSWORD: str | None = Field(
        default=None, repr=False
    )

    SMTP_FROM_EMAIL: str | None = None
    SMTP_FROM_NAME: str = "SiteForge"

    SMTP_TIMEOUT_SECONDS: int = Field(
        default=15, ge=1, le=60
    )

    # Brevo Email API settings
    BREVO_API_KEY: str | None = Field(
        default=None, repr=False
    )

    BREVO_SENDER_EMAIL: str | None = None
    BREVO_SENDER_NAME: str = "SiteForge"

    BREVO_TIMEOUT_SECONDS: int = Field(
        default=15, ge=1, le=60
    )

    # Password recovery settings
    PASSWORD_RESET_SECRET: str | None = Field(
        default=None, min_length=32, repr=False
    )

    OTP_EXPIRE_MINUTES: int = 5
    OTP_MAX_ATTEMPTS: int = 5
    OTP_RESEND_SECONDS: int = 60
    OTP_MAX_REQUESTS_PER_HOUR: int = 5
    RESET_TOKEN_EXPIRE_MINUTES: int = 10


settings = Settings()