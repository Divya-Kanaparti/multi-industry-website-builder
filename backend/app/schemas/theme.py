
from pydantic import BaseModel, ConfigDict
from typing import Any


# 1. Template response schema
class TemplateOut(BaseModel):
    id: int
    tier_name: str
    price: int
    included_features: list[str]

    model_config = ConfigDict(from_attributes=True)


# 2. Industry theme response schema
class IndustryThemeOut(BaseModel):
    id: int
    industry_key: str
    display_name: str
    primary_color: str
    secondary_color: str
    accent_color: str
    banner_image_url: str | None = None
    font_style: str
    icon_set: dict[str, Any]

    model_config = ConfigDict(from_attributes=True)


# 3. Combined theme and pricing response
class ThemeWithTiersResponse(BaseModel):
    industry_theme: IndustryThemeOut
    templates: list[TemplateOut]
