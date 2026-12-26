
from fastapi import APIRouter, Depends, status, Response
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.schemas.website import (
    BusinessProfileCreate,
    BusinessProfileUpdate,
    BusinessProfileOut
)
from app.services.website_service import (
    create_business_profile,
    get_user_websites,
    update_business_profile,
    delete_business_profile
)


router = APIRouter(
    prefix="/api/website",
    tags=["Websites"]
)


# Create a business profile
@router.post(
    "",
    response_model=BusinessProfileOut,
    status_code=status.HTTP_201_CREATED
)
def create_website(
    payload: BusinessProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return create_business_profile(
        db=db,
        user_id=current_user.id,
        payload=payload
    )


# Get all business profiles of the logged-in user
@router.get(
    "/my",
    response_model=list[BusinessProfileOut]
)
def get_my_websites(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_user_websites(
        db=db,
        user_id=current_user.id
    )


# Update an existing business profile
@router.put(
    "/{website_id}",
    response_model=BusinessProfileOut
)
def update_website(
    website_id: int,
    payload: BusinessProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return update_business_profile(
        db=db,
        user_id=current_user.id,
        website_id=website_id,
        payload=payload
    )


# Delete a business profile
@router.delete(
    "/{website_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_website(
    website_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    delete_business_profile(
        db=db,
        user_id=current_user.id,
        website_id=website_id
    )

    return Response(status_code=status.HTTP_204_NO_CONTENT)
