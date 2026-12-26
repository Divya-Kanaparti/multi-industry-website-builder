
import re
import uuid

from sqlalchemy.orm import Session

from app.models.business_profile import BusinessProfile


def generate_slug(name: str) -> str:
    """Generate a URL-friendly slug from a business name."""

    slug = name.lower().strip()
    slug = re.sub(r"[^a-z0-9]+", "-", slug)
    slug = slug.strip("-")
    if not slug:
        slug = "website"

    unique_id = uuid.uuid4().hex[:6]

    return f"{slug}-{unique_id}"


def generate_unique_slug(
    db: Session,
    name: str,
    exclude_website_id: int | None = None
) -> str:
    """Generate a slug that does not already belong to another website."""

    for _ in range(10):
        slug = generate_slug(name)

        query = db.query(BusinessProfile).filter(
            BusinessProfile.slug == slug
        )

        if exclude_website_id is not None:
            query = query.filter(
                BusinessProfile.id != exclude_website_id
            )

        if query.first() is None:
            return slug

    raise RuntimeError("Unable to generate a unique website slug.")
