
from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, Field, ConfigDict

from app.schemas.website import BusinessProfileOut
from app.schemas.theme import TemplateOut, IndustryThemeOut


# 1. Checkout request schema
class CheckoutRequest(BaseModel):
    website_id: int = Field(gt=0)
    template_id: int = Field(gt=0)
    payment_method: str = "mock_sandbox"


# 2. Order payment response schema
class OrderPaymentOut(BaseModel):
    id: int
    website_id: int
    template_id: int
    amount: Decimal
    payment_status: str
    transaction_ref: str | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# 3. Checkout response schema
class CheckoutResponse(BaseModel):
    order: OrderPaymentOut
    slug: str
    live_url: str
    website: BusinessProfileOut


# 4. Public website response schema
class PublicSiteResponse(BaseModel):
    published: bool
    website: BusinessProfileOut
    template: TemplateOut
    industry_theme: IndustryThemeOut
