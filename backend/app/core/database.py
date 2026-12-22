"""
MySQL + SQLAlchemy Database Setup (app/core/database.py)
Owner: Member 4 (Database & Deployment)

TODO: What to implement in this file:
1. Create SQLAlchemy `engine = create_engine(settings.DATABASE_URL, pool_pre_ping=True, pool_recycle=3600)`
   for reliable MySQL connections (local MySQL or cloud MySQL like Railway/Aiven/PlanetScale).
2. Create `SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)`.
3. Create declarative `Base = declarative_base()`.
4. Define FastAPI dependency `get_db()`:
   - Yields `db = SessionLocal()` and closes it in a `finally:` block.
"""
