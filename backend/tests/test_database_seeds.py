import json
import unittest
from unittest.mock import patch

from sqlalchemy import func, select
from sqlalchemy.orm import sessionmaker

from app.models import Base, IndustryTheme, Template
from tests.db_test_support import isolated_database_module, isolated_engine


class CatalogSeedTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        isolated_database_module()
        from app.seeds import seed_all
        cls.runner = seed_all

    def setUp(self):
        self.engine = self.enterContext(isolated_engine())
        Base.metadata.create_all(self.engine)
        self.sessions = sessionmaker(bind=self.engine, autoflush=False)
        self.enterContext(patch.object(self.runner, "SessionLocal", self.sessions))

    def count(self, db, model):
        return db.scalar(select(func.count()).select_from(model))

    def test_catalog_values_and_json(self):
        self.assertEqual(self.runner.seed_catalogs(), (4, 4))
        with self.sessions() as db:
            templates = db.scalars(select(Template)).all()
            self.assertEqual({t.tier_name: t.price for t in templates},
                             {"Basic": 999, "Standard": 1999, "Professional": 2999, "Premium": 3999})
            for template in templates:
                self.assertIsInstance(json.loads(json.dumps(template.included_features)), list)
            themes = db.scalars(select(IndustryTheme)).all()
            self.assertEqual({t.industry_key for t in themes}, {"hospital", "it_software", "real_estate", "restaurant"})
            for theme in themes:
                self.assertIsInstance(json.loads(json.dumps(theme.icon_set)), dict)
                self.assertTrue(all((theme.display_name, theme.primary_color, theme.secondary_color,
                                     theme.accent_color, theme.banner_image_url, theme.font_style)))

    def test_repeat_runs_preserve_customizations(self):
        self.runner.seed_catalogs()
        with self.sessions.begin() as db:
            db.scalar(select(Template).where(Template.tier_name == "Basic")).price = 1111
            db.scalar(select(IndustryTheme).where(IndustryTheme.industry_key == "hospital")).display_name = "Custom"
        self.assertEqual(self.runner.seed_catalogs(), (0, 0))
        with self.sessions() as db:
            self.assertEqual(self.count(db, Template), 4)
            self.assertEqual(self.count(db, IndustryTheme), 4)
            self.assertEqual(db.scalar(select(Template).where(Template.tier_name == "Basic")).price, 1111)
            self.assertEqual(db.scalar(select(IndustryTheme).where(IndustryTheme.industry_key == "hospital")).display_name, "Custom")

    def test_transaction_rolls_back_after_flush(self):
        def fail_after_flush(db):
            db.flush()
            raise RuntimeError("simulated")

        with patch.object(self.runner, "seed_industry_themes", fail_after_flush):
            with self.assertRaises(RuntimeError):
                self.runner.seed_catalogs()
        with self.sessions() as db:
            self.assertEqual(self.count(db, Template), 0)
            self.assertEqual(self.count(db, IndustryTheme), 0)

    @unittest.skip("Demo-user seeding and Argon2 verification remain pending.")
    def test_demo_user_seed_pending(self):
        pass
