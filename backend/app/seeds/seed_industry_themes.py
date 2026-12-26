"""Insert missing industry themes without changing existing records."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import IndustryTheme


THEMES = (
    {
        "industry_key": "hospital",
        "display_name": "Hospital / Healthcare",
        "primary_color": "#0B6E75",
        "secondary_color": "#E8F4F4",
        "accent_color": "#059669",
        "banner_image_url": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
        "font_style": "Inter, sans-serif",
        "icon_set": {"hero": "Stethoscope", "health": "HeartPulse", "care": "ShieldCheck", "building": "Building2"},
    },
    {
        "industry_key": "it_software",
        "display_name": "IT & Software",
        "primary_color": "#263A8B",
        "secondary_color": "#E2E8F0",
        "accent_color": "#00B4D8",
        "banner_image_url": "https://images.unsplash.com/photo-1518770660439-4636190af475",
        "font_style": "Space Grotesk, sans-serif",
        "icon_set": {"hero": "Code", "cloud": "Cloud", "processor": "Cpu"},
    },
    {
        "industry_key": "real_estate",
        "display_name": "Real Estate",
        "primary_color": "#183153",
        "secondary_color": "#FFF5E1",
        "accent_color": "#D4A373",
        "banner_image_url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
        "font_style": "Lora, sans-serif",
        "icon_set": {"hero": "Home", "key": "Key", "location": "MapPin"},
    },
    {
        "industry_key": "restaurant",
        "display_name": "Restaurant",
        "primary_color": "#8A2C24",
        "secondary_color": "#FFF3E8",
        "accent_color": "#E9A23B",
        "banner_image_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
        "font_style": "Playfair Display, serif",
        "icon_set": {"hero": "Utensils", "chef": "ChefHat", "rating": "Star"},
    },
)


def seed_industry_themes(db: Session) -> int:
    """Add missing themes to the caller's transaction and return the count."""
    added = 0
    for theme in THEMES:
        existing = db.scalar(select(IndustryTheme.id).where(
            IndustryTheme.industry_key == theme["industry_key"]
        ))
        if existing is None:
            db.add(IndustryTheme(**theme))
            added += 1
    return added
