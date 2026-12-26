import importlib
import unittest
from unittest.mock import MagicMock, patch

from fastapi import HTTPException
from sqlalchemy import text
from sqlalchemy.exc import OperationalError, TimeoutError

from app.models.base import Base
from tests.db_test_support import isolated_database_module, isolated_engine


class ConfigurationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.database = isolated_database_module()

    def test_shared_base_and_engine(self):
        db = self.database
        self.assertIs(db.Base, Base)
        self.assertIs(db.Base.metadata, Base.metadata)
        self.assertIs(importlib.import_module("app.core.database").engine, db.engine)
        self.assertIs(db.SessionLocal.kw["bind"], db.engine)
        self.assertFalse(db.SessionLocal.kw["autoflush"])

    def test_session_creation_and_closure(self):
        with isolated_engine() as engine:
            from sqlalchemy.orm import sessionmaker
            with patch.object(self.database, "SessionLocal", sessionmaker(bind=engine)):
                dependency = self.database.get_db()
                session = next(dependency)
                self.assertEqual(session.scalar(text("SELECT 1")), 1)
                dependency.close()
                self.assertFalse(session.in_transaction())

    def test_normal_completion_closes_session(self):
        session = MagicMock()
        with patch.object(self.database, "SessionLocal", return_value=session):
            dependency = self.database.get_db()
            self.assertIs(next(dependency), session)
            with self.assertRaises(StopIteration):
                next(dependency)
        session.close.assert_called_once()
        session.rollback.assert_not_called()

    def test_exception_rolls_back_and_closes(self):
        session = MagicMock()
        with patch.object(self.database, "SessionLocal", return_value=session):
            dependency = self.database.get_db()
            next(dependency)
            with self.assertRaises(ValueError):
                dependency.throw(ValueError("simulated"))
        session.rollback.assert_called_once()
        session.close.assert_called_once()

    def test_connection_failures_return_generic_response(self):
        for error in (OperationalError("test", {}, Exception("simulated")), TimeoutError("simulated")):
            with self.subTest(error=type(error).__name__):
                session = MagicMock()
                with patch.object(self.database, "SessionLocal", return_value=session):
                    dependency = self.database.get_db()
                    next(dependency)
                    with self.assertRaises(HTTPException) as raised:
                        dependency.throw(error)
                self.assertEqual(raised.exception.status_code, 503)
                self.assertEqual(raised.exception.detail, "Database temporarily unavailable.")
                session.rollback.assert_called_once()
                session.close.assert_called_once()
