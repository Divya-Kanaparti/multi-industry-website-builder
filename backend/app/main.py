
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

from app.routers import (
    auth,
    themes,
    websites,
    uploads,
    orders,
    public_site
)


# Create FastAPI application
app = FastAPI(
    title="Multi-Industry Website Builder API"
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.CLIENT_URL],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"]
)


# Register API routers
app.include_router(auth.router)
app.include_router(themes.router)
app.include_router(websites.router)
app.include_router(uploads.router)
app.include_router(orders.router)
app.include_router(public_site.router)


# Health check endpoint
@app.get("/api/health")
def health_check():
    return {"status": "ok"}
