"""
Industry Theme & Template Schemas (app/schemas/theme.py)
Owner: Member 3 (Backend & APIs)

TODO: Define Pydantic v2 schemas:
1. `TemplateOut`: `id`, `tier_name`, `price`, `included_features` (`from_attributes=True`).
2. `IndustryThemeOut`: `id`, `industry_key`, `display_name`, `primary_color`, `secondary_color`,
   `accent_color`, `banner_image_url`, `font_style`, `icon_set` (`from_attributes=True`).
3. `ThemeWithTiersResponse`: `industry_theme: IndustryThemeOut`, `templates: list[TemplateOut]`.
"""
