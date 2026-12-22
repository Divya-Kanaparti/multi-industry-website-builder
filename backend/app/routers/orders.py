
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.schemas.order import CheckoutRequest, CheckoutResponse, OrderPaymentOut
from app.services.order_service import checkout_website, get_user_orders


router = APIRouter(
    prefix="/api/orders",
    tags=["Orders"]
)


# Mock checkout and publish website
@router.post(
    "/checkout",
    response_model=CheckoutResponse,
    status_code=status.HTTP_201_CREATED
)
def checkout(
    payload: CheckoutRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return checkout_website(
        db=db,
        user_id=current_user.id,
        payload=payload
    )


# Get logged-in user's order history
@router.get(
    "/my",
    response_model=list[OrderPaymentOut]
)
def get_my_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_user_orders(
        db=db,
        user_id=current_user.id
    )
