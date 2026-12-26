"""Insert missing template tiers without changing existing records."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Template


TEMPLATES = (
    ("Basic", 999, (
        "Company information", "Logo", "Tagline and about", "Services",
        "Contact footer", "Industry-specific theme",
    )),
    ("Standard", 1999, (
        "Company information", "Logo", "Tagline and about", "Services",
        "Contact footer", "Industry-specific theme", "Founder profile",
        "Stats counters", "Live Google Map embed",
    )),
    ("Professional", 2999, (
        "Company information", "Logo", "Tagline and about", "Services",
        "Contact footer", "Industry-specific theme", "Founder profile",
        "Stats counters", "Live Google Map embed", "Portfolio showcase",
        "Image gallery grid", "Client reviews",
    )),
    ("Premium", 3999, (
        "Company information", "Logo", "Tagline and about", "Services",
        "Contact footer", "Industry-specific theme", "Founder profile",
        "Stats counters", "Live Google Map embed", "Portfolio showcase",
        "Image gallery grid", "Client reviews", "Enhanced hero layout",
        "Visual polish", "Smooth animations",
    )),
)


def seed_templates(db: Session) -> int:
    """Add missing tiers to the caller's transaction and return the count."""
    added = 0
    for name, price, features in TEMPLATES:
        existing = db.scalar(select(Template.id).where(Template.tier_name == name))
        if existing is None:
            db.add(Template(tier_name=name, price=price, included_features=list(features)))
            added += 1
    return added
