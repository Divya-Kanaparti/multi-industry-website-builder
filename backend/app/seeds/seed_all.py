"""Seed the template and theme catalogs with python -m app.seeds.seed_all."""
import sys

from app.core.database import SessionLocal
from app.seeds.seed_industry_themes import seed_industry_themes
from app.seeds.seed_templates import seed_templates


def seed_catalogs() -> tuple[int, int]:
    """Insert missing catalog records in one transaction."""
    with SessionLocal.begin() as db:
        templates_added = seed_templates(db)
        themes_added = seed_industry_themes(db)
    return templates_added, themes_added


def main() -> int:
    try:
        templates_added, themes_added = seed_catalogs()
    except Exception:
        print("Catalog seeding failed. The transaction was rolled back.", file=sys.stderr)
        return 1
    print(f"Catalogs ready. Added {templates_added} templates and {themes_added} themes.")
    print("Demo-user seeding is not included.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
