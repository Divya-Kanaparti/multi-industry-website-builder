
# from datetime import datetime
# from decimal import Decimal

# from pydantic import BaseModel, Field, ConfigDict

# from app.schemas.website import BusinessProfileOut
# from app.schemas.theme import TemplateOut, IndustryThemeOut


# # Checkout request schema
# class CheckoutRequest(BaseModel):

#     website_id: int = Field(gt=0)
#     template_id: int = Field(gt=0)
#     payment_method: str = "mock_sandbox"


# # Order payment response schema
# class OrderPaymentOut(BaseModel):

#     id: int
#     website_id: int
#     template_id: int
#     amount: Decimal
#     payment_status: str
#     transaction_ref: str | None = None
#     created_at: datetime

#     model_config = ConfigDict(from_attributes=True)


# # Checkout response schema
# class CheckoutResponse(BaseModel):

#     order: OrderPaymentOut
#     slug: str
#     live_url: str
#     website: BusinessProfileOut


# # Public website response schema
# class PublicSiteResponse(BaseModel):

#     published: bool
#     website: BusinessProfileOut
#     template: TemplateOut
#     industry_theme: IndustryThemeOut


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

    # Payment history details
    website_name: str | None = None
    template_name: str | None = None
    previous_template_name: str | None = None
    transaction_type: str | None = None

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