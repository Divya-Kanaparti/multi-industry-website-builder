
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.industry_theme import IndustryTheme
from app.models.template import Template
from app.schemas.theme import ThemeWithTiersResponse


router = APIRouter(
    prefix="/api/themes",
    tags=["Themes"]
)


@router.get(
    "/{industry}",
    response_model=ThemeWithTiersResponse
)
def get_industry_theme(
    industry: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Find the requested industry
    theme = db.query(IndustryTheme).filter(
        IndustryTheme.industry_key == industry.lower()
    ).first()

    if theme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Industry theme not found"
        )

    # Fetch all four pricing tiers
    templates = db.query(Template).order_by(
        Template.price.asc()
    ).all()

    if len(templates) != 4:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Pricing templates are not configured correctly"
        )

    return ThemeWithTiersResponse(
        industry_theme=theme,
        templates=templates
    )
