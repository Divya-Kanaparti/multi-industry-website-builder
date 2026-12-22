"""
Template SQLAlchemy Model (app/models/template.py)
Owner: Member 4 (Database & Deployment)

Table: `templates` (Section 3.3 Database Schema Design)
Columns:
- `id`: Integer, Primary Key, auto-increment
- `tier_name`: String(50), nullable=False, UNIQUE ("Basic", "Standard", "Professional", "Premium")
- `price`: Integer, nullable=False (999, 1999, 2999, or 3999)
- `included_features`: JSON, nullable=False (list of feature strings / section flags per tier)

TODO: Define `Template(Base)` SQLAlchemy model controlling the 4 fixed price-tiered templates.
"""
