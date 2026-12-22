"""
Collision-Free URL Slug Generator (app/utils/slug_generator.py)
Owner: Member 3 (Backend & APIs)

TODO: What to implement in this file:
1. `slugify_company_name(company_name: str) -> str`:
   - Lowercase, replace non-alphanumeric runs with `-`, strip leading/trailing `-`.
   - Fallback to `"business"` if empty.
   - Example: "Apex Hospital" -> "apex-hospital".
2. `generate_unique_slug(db: Session, company_name: str, exclude_website_id: int | None = None) -> str`:
   - Query `BusinessProfile` in MySQL to check if `candidate` slug already exists
     (ignoring `exclude_website_id` if provided).
   - Handle duplicate company names safely (Page 4 edge case):
     1st "Apex Hospital" -> `"apex-hospital"`
     2nd "Apex Hospital" -> `"apex-hospital-2"`, then `"-3"`, etc.
"""
