"""
Application Settings (app/core/config.py)
Owner: Member 4 (Database & Deployment)

TODO: What to implement in this file:
1. Use `pydantic_settings.BaseSettings` (with `model_config = SettingsConfigDict(env_file=".env")`)
   to load and validate environment variables:
   - `APP_ENV`, `PORT`, `CLIENT_URL`
   - `DATABASE_URL` (MySQL connection URI: `mysql+pymysql://...`)
   - `JWT_SECRET`, `JWT_ALGORITHM` ("HS256"), `JWT_EXPIRE_MINUTES`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `PAYMENT_MODE` ("mock")
2. Export singleton `settings = Settings()`.
"""
