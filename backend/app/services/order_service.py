
# from uuid import uuid4

# from fastapi import HTTPException, status
# from sqlalchemy.orm import Session

# from app.models.business_profile import BusinessProfile
# from app.models.template import Template
# from app.models.order_payment import OrderPayment

# from app.schemas.order import (
#     CheckoutRequest,
#     CheckoutResponse,
#     OrderPaymentOut,
# )

# from app.schemas.website import BusinessProfileOut

# from app.utils.slug_generator import generate_unique_slug


# ALLOWED_TEMPLATE_PRICES = {999, 1999, 2999, 3999}


# def checkout_website(
#     db: Session,
#     user_id: int,
#     payload: CheckoutRequest
# ) -> CheckoutResponse:

#     try:
#         # 1. Fetch the business website
#         website = db.query(BusinessProfile).filter(
#             BusinessProfile.id == payload.website_id
#         ).first()

#         if not website:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Website not found."
#             )

#         # 2. Verify website ownership
#         if website.user_id != user_id:
#             raise HTTPException(
#                 status_code=status.HTTP_403_FORBIDDEN,
#                 detail="You do not own this website."
#             )

#         # 3. Validate payment method
#         if payload.payment_method != "mock_sandbox":
#             raise HTTPException(
#                 status_code=status.HTTP_400_BAD_REQUEST,
#                 detail="Only mock sandbox payments are supported."
#             )

#         # 4. Fetch selected template
#         template = db.query(Template).filter(
#             Template.id == payload.template_id
#         ).first()

#         if not template:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Selected template not found."
#             )

#         # 5. Validate template price
#         if template.price not in ALLOWED_TEMPLATE_PRICES:
#             raise HTTPException(
#                 status_code=status.HTTP_400_BAD_REQUEST,
#                 detail="Invalid template price."
#             )

#         # 6. Generate a unique slug if necessary
#         if not website.slug:
#             website.slug = generate_unique_slug(
#                 db,
#                 website.company_name,
#                 exclude_website_id=website.id
#             )
#         else:
#             existing_slug = db.query(BusinessProfile).filter(
#                 BusinessProfile.slug == website.slug,
#                 BusinessProfile.id != website.id
#             ).first()

#             if existing_slug:
#                 website.slug = generate_unique_slug(
#                     db,
#                     website.company_name,
#                     exclude_website_id=website.id
#                 )

#         # 7. Assign template and publish website
#         website.selected_template_id = template.id
#         website.is_published = True

#         # 8. Create mock payment record
#         order = OrderPayment(
#             user_id=user_id,
#             website_id=website.id,
#             template_id=template.id,
#             amount=template.price,
#             payment_status="paid",
#             transaction_ref=f"TXN_MOCK_{uuid4().hex[:10].upper()}"
#         )

#         db.add(order)

#         # 9. Commit payment and publishing together
#         db.commit()

#         db.refresh(order)
#         db.refresh(website)

#         # 10. Build response
#         return CheckoutResponse(
#             order=OrderPaymentOut.model_validate(
#                 order,
#                 from_attributes=True
#             ),
#             slug=website.slug,
#             live_url=f"/site/{website.slug}",
#             website=BusinessProfileOut.model_validate(
#                 website,
#                 from_attributes=True
#             )
#         )

#     except HTTPException:
#         db.rollback()
#         raise

#     except Exception:
#         db.rollback()
#         raise


# def get_user_orders(
#     db: Session,
#     user_id: int
# ) -> list[OrderPaymentOut]:

#     orders = (
#         db.query(OrderPayment)
#         .filter(OrderPayment.user_id == user_id)
#         .order_by(OrderPayment.created_at.desc())
#         .all()
#     )

#     return [
#         OrderPaymentOut.model_validate(
#             order,
#             from_attributes=True
#         )
#         for order in orders
#     ]


# # Alias matching the original TODO function name
# process_mock_checkout = checkout_website

from uuid import uuid4

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.business_profile import BusinessProfile
from app.models.template import Template
from app.models.order_payment import OrderPayment

from app.schemas.order import (
    CheckoutRequest,
    CheckoutResponse,
    OrderPaymentOut,
)

from app.schemas.website import BusinessProfileOut
from app.utils.slug_generator import generate_unique_slug


ALLOWED_TEMPLATE_PRICES = {999, 1999, 2999, 3999}


def checkout_website(
    db: Session,
    user_id: int,
    payload: CheckoutRequest
) -> CheckoutResponse:

    try:
        # 1. Fetch and lock the business website
        website = (
            db.query(BusinessProfile)
            .filter(BusinessProfile.id == payload.website_id)
            .populate_existing()
            .with_for_update()
            .first()
        )

        if not website:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Website not found."
            )

        # 2. Verify website ownership
        if website.user_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not own this website."
            )

        # 3. Validate payment method
        if payload.payment_method != "mock_sandbox":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only mock sandbox payments are supported."
            )

        # 4. Fetch selected template
        template = db.query(Template).filter(
            Template.id == payload.template_id
        ).first()

        if not template:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Selected template not found."
            )

        # 5. Validate template price
        if template.price not in ALLOWED_TEMPLATE_PRICES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid template price."
            )

        # 6. Prevent duplicate successful payments
        existing_order = (
            db.query(OrderPayment)
            .filter(
                OrderPayment.website_id == website.id,
                OrderPayment.template_id == template.id,
                OrderPayment.payment_status == "paid"
            )
            .with_for_update()
            .first()
        )

        if existing_order:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This website has already paid for this template."
            )

        # 7. Generate a unique slug if necessary
        if not website.slug:
            website.slug = generate_unique_slug(
                db,
                website.company_name,
                exclude_website_id=website.id
            )
        else:
            existing_slug = db.query(BusinessProfile).filter(
                BusinessProfile.slug == website.slug,
                BusinessProfile.id != website.id
            ).first()

            if existing_slug:
                website.slug = generate_unique_slug(
                    db,
                    website.company_name,
                    exclude_website_id=website.id
                )

        # 8. Assign template and publish website
        website.selected_template_id = template.id
        website.is_published = True

        # 9. Create mock payment record
        order = OrderPayment(
            user_id=user_id,
            website_id=website.id,
            template_id=template.id,
            amount=template.price,
            payment_status="paid",
            transaction_ref=f"TXN_MOCK_{uuid4().hex[:10].upper()}"
        )

        db.add(order)

        # 10. Commit payment and publishing together
        db.commit()

        db.refresh(order)
        db.refresh(website)

        # 11. Build response
        return CheckoutResponse(
            order=OrderPaymentOut.model_validate(
                order,
                from_attributes=True
            ),
            slug=website.slug,
            live_url=f"/site/{website.slug}",
            website=BusinessProfileOut.model_validate(
                website,
                from_attributes=True
            )
        )

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        raise


def get_user_orders(
    db: Session,
    user_id: int
) -> list[OrderPaymentOut]:

    orders = (
        db.query(OrderPayment)
        .filter(OrderPayment.user_id == user_id)
        .order_by(OrderPayment.created_at.desc())
        .all()
    )

    return [
        OrderPaymentOut.model_validate(
            order,
            from_attributes=True
        )
        for order in orders
    ]


# Alias matching the original TODO function name
process_mock_checkout = checkout_website