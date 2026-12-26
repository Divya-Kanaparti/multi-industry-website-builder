"""Helpers for isolated database tests."""
import importlib
import os
from contextlib import contextmanager
from unittest.mock import patch

from sqlalchemy import create_engine, event


def isolated_database_module():
    # Override the URL before importing the application database module.
    with patch.dict(os.environ, {"DATABASE_URL": "sqlite:///:memory:"}):
        module = importlib.import_module("app.core.database")
    if module.engine.dialect.name != "sqlite":
        raise RuntimeError("Database tests require an isolated SQLite configuration.")
    return module


@contextmanager
def isolated_engine():
    engine = create_engine("sqlite:///:memory:")

    @event.listens_for(engine, "connect")
    def enable_foreign_keys(connection, _record):
        connection.execute("PRAGMA foreign_keys=ON")

    try:
        yield engine
    finally:
        engine.dispose()
