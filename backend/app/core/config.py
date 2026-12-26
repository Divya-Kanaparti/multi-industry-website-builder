"""Environment-based application settings."""
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=Path(__file__).resolve().parents[2] / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
        hide_input_in_errors=True,
    )

    APP_ENV: str = "development"
    PORT: int = 8000
    CLIENT_URL: str = "http://localhost:5173"
    DATABASE_URL: str = Field(min_length=1, repr=False)
    JWT_SECRET: str | None = Field(default=None, repr=False)
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 60
    CLOUDINARY_CLOUD_NAME: str | None = None
    CLOUDINARY_API_KEY: str | None = Field(default=None, repr=False)
    CLOUDINARY_API_SECRET: str | None = Field(default=None, repr=False)
    PAYMENT_MODE: str = "mock"


settings = Settings()
