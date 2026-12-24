"""Insert default templates and industry themes idempotently."""
from decimal import Decimal
from sqlalchemy import select
import database
from models import IndustryTheme, Template

TEMPLATES = [("Basic", "999.00", ["Responsive website", "Basic customization"]), ("Standard", "1999.00", ["Responsive website", "Service pages", "Gallery"]), ("Professional", "2999.00", ["All Standard features", "Portfolio", "Reviews"]), ("Premium", "3999.00", ["All Professional features", "Advanced customization", "Priority support"])]
THEMES = [
    ("hospital_healthcare", "#0B6E75", "#E8F4F4", "#F4A261", "Inter", "medical"),
    ("it_software", "#263A8B", "#EAF0FF", "#00B4D8", "Inter", "technology"),
    ("real_estate", "#264653", "#F3F1EA", "#D4A373", "Lora", "architecture"),
    ("restaurant", "#8A2C24", "#FFF3E8", "#E9A23B", "Playfair Display", "food"),
]

def seed_data():
    with database.SessionLocal.begin() as db:
        for name, price, features in TEMPLATES:
            row = db.scalar(select(Template).where(Template.tier_name == name))
            if row is None:
                db.add(Template(tier_name=name, price=Decimal(price), included_features=features))
        for key, primary, secondary, accent, font, icon in THEMES:
            row = db.scalar(select(IndustryTheme).where(IndustryTheme.industry_key == key))
            if row is None:
                db.add(IndustryTheme(industry_key=key, primary_color=primary, secondary_color=secondary, accent_color=accent, font_style=font, icon_style=icon))

if __name__ == "__main__":
    seed_data()
    print("Seed data inserted or already present.")
