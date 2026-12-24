# Multi Industry Builder database module

SQLAlchemy 2.x models, a MySQL/PyMySQL engine, Alembic migration, FastAPI session dependency, and idempotent reference data seed.

## Setup (Windows PowerShell)

Install and start MySQL Server, then open a PowerShell terminal in this folder. Create the database once:

```powershell
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS multi_industry_builder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
Copy-Item .env.example .env
notepad .env
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
alembic upgrade head
python seed_data.py
pytest -q
```

Set `DB_USER`, `DB_PASSWORD`, and optional host/port/name in `.env`. `DATABASE_URL` can supply a full SQLAlchemy URL instead. Do not commit `.env` or real credentials. To use a non-root MySQL account, create/grant it using your local MySQL administration policy.

## Integration

Import the shared metadata and models using `from database import Base, SessionLocal, get_db` and `from models import User, BusinessProfile, ...`. In FastAPI, add `db: Session = Depends(get_db)`. Always leave session closing to the dependency. Do not instantiate a second `Base`.

`OrderPayment.website_id` references `business_profiles.id`. Payment foreign keys use `RESTRICT`; profile deletion therefore fails while payments refer to it. Child content rows cascade with their business profile. MySQL unique indexes permit many `NULL` slugs, and the check constraint requires a slug when published.

## Tests

`pytest -q` runs isolated SQLite tests in temporary files. They verify model imports, CRUD and relationships, uniqueness, check constraints, payment deletion protection, and repeatable seeding. Alembic `upgrade head` against MySQL applies the initial schema. The migration uses shared model metadata to create all nine tables, keeping one definition of the schema.
