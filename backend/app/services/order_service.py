# """
# Order Checkout & Publishing Service (app/services/order_service.py)
# Owner: Member 3 (Backend & APIs)

# TODO: What to implement in this file:
# 1. `process_mock_checkout(db: Session, user_id: int, payload: CheckoutRequest) -> CheckoutResponse`:
#    - Fetch `BusinessProfile` (`payload.website_id`) -> verify exists & `user_id` owns it.
#    - Fetch `Template` (`payload.template_id`) -> verify exists (price 999 / 1999 / 2999 / 3999).
#    - Record mock/sandbox payment in `orders_payments`:
#      - `amount = template.price`
#      - `payment_status = "paid"`
#      - `transaction_ref = f"TXN_MOCK_{uuid4().hex[:10].upper()}"`
#    - Generate collision-free unique slug if not already assigned (or update if needed):
#      `slug = generate_unique_slug(db, website.company_name, exclude_website_id=website.id)`
#    - Update `website`:
#      - `website.slug = slug`
#      - `website.selected_template_id = template.id`
#      - `website.is_published = True`
#    - Commit transaction atomically and return `{ order, slug, live_url: f"/site/{slug}", website }`.
# """

from uuid import uuid4

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, OperationalError
from sqlalchemy.orm import Session

from app.models.business_profile import BusinessProfile
from app.models.industry_theme import IndustryTheme
from app.models.order_payment import OrderPayment
from app.models.template import Template

from app.schemas.order import (
    CheckoutRequest,
    CheckoutResponse,
    OrderPaymentOut
)

from app.schemas.website import BusinessProfileOut
from app.services.website_projection import website_data
from app.utils.slug_generator import generate_unique_slug


# Fixed template pricing as specified in the assessment
TIER_PRICES = {
    "basic": 999,
    "standard": 1999,
    "professional": 2999,
    "premium": 3999
}


# Convert database order into response schema
def serialize_order(order: OrderPayment) -> OrderPaymentOut:

    return OrderPaymentOut(
        id=order.id,
        website_id=order.website_id,
        template_id=order.template_id,
        amount=order.amount,
        payment_status=order.payment_status,
        transaction_ref=order.transaction_ref,
        created_at=order.created_at
    )


# Prepare checkout response
def build_checkout_response(
    db: Session,
    website: BusinessProfile,
    order: OrderPayment
) -> CheckoutResponse:

    return CheckoutResponse(
        order=serialize_order(order),
        slug=website.slug,
        live_url=f"/site/{website.slug}",
        website=BusinessProfileOut.model_validate(
            website_data(db, website)
        )
    )


# Process individual checkout transaction
def process_checkout(
    db: Session,
    user_id: int,
    payload: CheckoutRequest
) -> CheckoutResponse:

    # 1. Allow only simulated payments
    if payload.payment_method not in (
        "mock",
        "mock_sandbox"
    ):
        raise HTTPException(
            status_code=400,
            detail="Only mock payments are supported"
        )

    # 2. Fetch and lock the website record
    website = db.scalars(
        select(BusinessProfile)
        .where(
            BusinessProfile.id == payload.website_id
        )
        .with_for_update()
        .execution_options(populate_existing=True)
    ).first()

    if website is None or website.user_id != user_id:

        raise HTTPException(
            status_code=404,
            detail="Website not found"
        )

    # 3. Prevent duplicate successful payments
    existing_order = db.scalars(
        select(OrderPayment)
        .where(
            OrderPayment.website_id == website.id,
            OrderPayment.user_id == user_id,
            OrderPayment.payment_status == "paid"
        )
        .order_by(OrderPayment.id.desc())
        .with_for_update()
    ).first()

    if existing_order is not None:

        if (
            existing_order.template_id == payload.template_id
            and website.is_published
            and website.slug
            and website.selected_template_id
            == existing_order.template_id
        ):

            return build_checkout_response(
                db,
                website,
                existing_order
            )

        raise HTTPException(
            status_code=409,
            detail="Website has already been purchased"
        )

    if website.is_published:

        raise HTTPException(
            status_code=409,
            detail="Invalid website publication state"
        )

    # 4. Retrieve the selected template
    template = db.get(
        Template,
        payload.template_id
    )

    if template is None:

        raise HTTPException(
            status_code=404,
            detail="Template not found"
        )

    # 5. Validate template price on the server
    tier_name = template.tier_name.strip().lower()

    expected_price = TIER_PRICES.get(tier_name)

    if (
        expected_price is None
        or template.price != expected_price
    ):

        raise HTTPException(
            status_code=409,
            detail="Invalid template pricing configuration"
        )

    # 6. Verify the selected industry
    industry_theme = db.scalars(
        select(IndustryTheme)
        .where(
            IndustryTheme.industry_key == website.industry
        )
    ).first()

    if industry_theme is None:

        raise HTTPException(
            status_code=422,
            detail="Unsupported website industry"
        )

    # 7. Validate required business information
    if not all([
        website.company_name
        and website.company_name.strip(),

        website.tagline
        and website.tagline.strip(),

        website.about_company
        and website.about_company.strip(),

        website.contact_details
    ]):

        raise HTTPException(
            status_code=422,
            detail="Complete business details before publishing"
        )

    # 8. Check for existing website slugs
    def slug_exists(candidate: str) -> bool:

        result = db.scalar(
            select(BusinessProfile.id)
            .where(
                BusinessProfile.slug == candidate,
                BusinessProfile.id != website.id
            )
        )

        return result is not None

    # Generate the unique website slug
    if not website.slug:

        website.slug = generate_unique_slug(
            website.company_name,
            slug_exists
        )

    # 9. Generate a mock transaction reference
    transaction_ref = (
        f"TXN_MOCK_{uuid4().hex.upper()}"
    )

    # 10. Create payment record
    order = OrderPayment(
        user_id=user_id,
        website_id=website.id,
        template_id=template.id,
        amount=expected_price,
        payment_status="paid",
        transaction_ref=transaction_ref
    )

    db.add(order)

    # 11. Publish the website
    website.selected_template_id = template.id
    website.is_published = True

    # Flush changes without committing immediately
    db.flush()
    db.refresh(order)

    # 12. Prepare response
    return build_checkout_response(
        db,
        website,
        order
    )


# Main checkout service used by the order router
def checkout_website(
    db: Session,
    user_id: int,
    payload: CheckoutRequest
) -> CheckoutResponse:

    # Retry concurrent checkout conflicts
    for attempt in range(3):

        try:

            response = process_checkout(
                db,
                user_id,
                payload
            )

            # Commit payment and publication together
            db.commit()

            return response

        except (IntegrityError, OperationalError) as exc:

            db.rollback()

            error_code = getattr(
                exc.orig,
                "args",
                (None,)
            )[0]

            # MySQL duplicate key, deadlock and lock timeout
            if error_code not in (1062, 1213, 1205):
                raise

            if attempt == 2:

                raise HTTPException(
                    status_code=409,
                    detail="Concurrent checkout. Please retry."
                ) from exc

        except Exception:

            db.rollback()
            raise

    raise HTTPException(
        status_code=409,
        detail="Please retry checkout"
    )


# Retrieve payment history of the logged-in user
def get_user_orders(
    db: Session,
    user_id: int
) -> list[OrderPaymentOut]:

    orders = db.scalars(
        select(OrderPayment)
        .where(OrderPayment.user_id == user_id)
        .order_by(OrderPayment.id.desc())
    ).all()

    return [
        serialize_order(order)
        for order in orders
    ]