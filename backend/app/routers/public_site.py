
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.public_site_service import get_public_site
from app.schemas.order import PublicSiteResponse


router = APIRouter(
    prefix="/api/public",
    tags=["Public Site"]
)


@router.get("/site/{slug}", response_model=PublicSiteResponse)
def get_public_website(
    slug: str,
    db: Session = Depends(get_db)
):
    return get_public_site(
        db=db,
        slug=slug
    )
