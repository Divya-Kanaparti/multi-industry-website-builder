"""Checkout request and response schemas."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class CheckoutRequest(BaseModel):
    website_id: int = Field(gt=0)
    template_id: int = Field(gt=0)
    payment_method: Literal["mock_sandbox"] = "mock_sandbox"


class CheckoutResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    order_id: int
    website_id: int
    template_id: int
    template_name: str
    amount: int
    payment_status: Literal["pending", "paid", "failed"]
    created_at: datetime
