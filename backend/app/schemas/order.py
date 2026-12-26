# <<<<<<< UmaMahesh-Database
# """Checkout request and response schemas."""

# from datetime import datetime
# from typing import Literal

# from pydantic import BaseModel, ConfigDict, Field


# class CheckoutRequest(BaseModel):
#     website_id: int = Field(gt=0)
#     template_id: int = Field(gt=0)
#     payment_method: Literal["mock_sandbox"] = "mock_sandbox"


# class CheckoutResponse(BaseModel):
#     model_config = ConfigDict(from_attributes=True)

#     order_id: int
#     website_id: int
#     template_id: int
#     template_name: str
#     amount: int
#     payment_status: Literal["pending", "paid", "failed"]
#     created_at: datetime
# =======

# from datetime import datetime
# from decimal import Decimal

# from pydantic import BaseModel, Field, ConfigDict

# from app.schemas.website import BusinessProfileOut
# from app.schemas.theme import TemplateOut, IndustryThemeOut


# # 1. Checkout request schema
# class CheckoutRequest(BaseModel):
#     website_id: int = Field(gt=0)
#     template_id: int = Field(gt=0)
#     payment_method: str = "mock_sandbox"


# # 2. Order payment response schema
# class OrderPaymentOut(BaseModel):
#     id: int
#     website_id: int
#     template_id: int
#     amount: Decimal
#     payment_status: str
#     transaction_ref: str | None = None
#     created_at: datetime

#     model_config = ConfigDict(from_attributes=True)

# # 3. Checkout response schema
# class CheckoutResponse(BaseModel):
#     order: OrderPaymentOut
#     slug: str
#     live_url: str
#     website: BusinessProfileOut


# # 4. Public website response schema
# class PublicSiteResponse(BaseModel):
#     published: bool
#     website: BusinessProfileOut
#     template: TemplateOut
#     industry_theme: IndustryThemeOut
# >>>>>>> main

from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, Field, ConfigDict

from app.schemas.website import BusinessProfileOut
from app.schemas.theme import TemplateOut, IndustryThemeOut


# Checkout request schema
class CheckoutRequest(BaseModel):

    website_id: int = Field(gt=0)
    template_id: int = Field(gt=0)
    payment_method: str = "mock_sandbox"


# Order payment response schema
class OrderPaymentOut(BaseModel):

    id: int
    website_id: int
    template_id: int
    amount: Decimal
    payment_status: str
    transaction_ref: str | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Checkout response schema
class CheckoutResponse(BaseModel):

    order: OrderPaymentOut
    slug: str
    live_url: str
    website: BusinessProfileOut


# Public website response schema
class PublicSiteResponse(BaseModel):

    published: bool
    website: BusinessProfileOut
    template: TemplateOut
    industry_theme: IndustryThemeOut