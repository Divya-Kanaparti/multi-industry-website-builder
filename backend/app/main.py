"""
FastAPI Application Entry Point (app/main.py)
Owner: Member 3 (Backend & APIs) & Member 4 (Database & Deployment)

TODO: What to implement in this file:
1. Create the `FastAPI(title="Multi-Industry Website Builder API")` instance.
2. Configure `CORSMiddleware` allowing `settings.CLIENT_URL` (with `allow_credentials=True`,
   all needed methods `GET/POST/PUT/DELETE/OPTIONS`, and `Authorization` header).
3. On startup / lifespan:
   - Optionally call `Base.metadata.create_all(bind=engine)` (or rely on Alembic migrations)
     after importing all models from `app.models`.
4. Include all API routers with `/api` prefixes:
   - `auth.router`        -> `/api/auth`
   - `themes.router`      -> `/api/themes`
   - `websites.router`    -> `/api/website`
   - `uploads.router`     -> `/api/upload`
   - `orders.router`      -> `/api/orders`
   - `public_site.router` -> `/api/public`
5. Add `GET /api/health` endpoint returning `{"status": "ok"}` for Render/Railway health checks.
"""
