"""SQLAlchemy engine and request-scoped sessions."""
from collections.abc import Generator

from fastapi import HTTPException, status
from sqlalchemy import create_engine
from sqlalchemy.engine import make_url
from sqlalchemy.exc import (
    ArgumentError,
    DisconnectionError,
    OperationalError,
    SQLAlchemyError,
    TimeoutError as PoolTimeoutError,
)
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import settings
from app.models.base import Base as Base


def _create_engine():
    try:
        url = make_url(settings.DATABASE_URL)
        options = {"pool_pre_ping": True, "hide_parameters": True}
        if url.get_backend_name() == "mysql":
            if "charset" not in url.query:
                url = url.update_query_dict({"charset": "utf8mb4"})
            options.update(pool_recycle=3600, pool_size=5, max_overflow=10, pool_timeout=30)
        return create_engine(url, **options)
    except (ArgumentError, ValueError, TypeError):
        raise RuntimeError("Invalid database connection configuration.") from None


engine = _create_engine()
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    except (OperationalError, DisconnectionError, PoolTimeoutError):
        try:
            db.rollback()
        except SQLAlchemyError:
            pass
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database temporarily unavailable.",
        ) from None
    except Exception:
        try:
            db.rollback()
        except SQLAlchemyError:
            pass
        raise
    finally:
        db.close()
