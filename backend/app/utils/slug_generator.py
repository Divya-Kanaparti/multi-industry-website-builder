import re
import uuid


def generate_slug(name: str) -> str:
    """
    Generate a URL-friendly unique slug from a business name.
    """

    slug = name.lower().strip()

    # Replace spaces and special characters with hyphens
    slug = re.sub(r"[^a-z0-9]+", "-", slug)

    # Remove leading and trailing hyphens
    slug = slug.strip("-")

    # Add a unique suffix
    unique_id = uuid.uuid4().hex[:6]

    return f"{slug}-{unique_id}"