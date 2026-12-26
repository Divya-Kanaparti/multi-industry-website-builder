import unittest

from sqlalchemy import Boolean, DateTime, Integer, JSON, String, Text, inspect
from sqlalchemy.orm import Session, configure_mappers

from app.models import (
    Base, User, BusinessProfile, BusinessService, BusinessPortfolio,
    BusinessGalleryImage, BusinessReview, Template, IndustryTheme, OrderPayment,
)
from tests.db_test_support import isolated_engine


# S denotes a bounded string, T text, I integer, J JSON, D datetime, B boolean.
SCHEMA = {
    "users": "id:I name:S120 email:S255 password_hash:S255 created_at:D",
    "business_profiles": (
        "id:I user_id:I company_name:S200 slug:S220 tagline:S255 industry:S80 "
        "about_company:T logo_url:S500 founder_photo_url:S500 about_founder:T "
        "total_projects:I total_clients:I google_map_link:T contact_details:J "
        "selected_template_id:I is_published:B updated_at:D"
    ),
    "business_services": "id:I website_id:I title:S200 description:T sort_order:I",
    "business_portfolio": "id:I website_id:I title:S200 description:T image_url:S500 project_link:S500 sort_order:I",
    "business_gallery_images": "id:I website_id:I image_url:S500 caption:S255 sort_order:I",
    "business_reviews": "id:I website_id:I client_name:S150 role_or_company:S200 rating:I comment:T",
    "templates": "id:I tier_name:S50 price:I included_features:J",
    "industry_themes": (
        "id:I industry_key:S80 display_name:S120 primary_color:S20 secondary_color:S20 "
        "accent_color:S20 banner_image_url:S500 font_style:S120 icon_set:J"
    ),
    "orders_payments": (
        "id:I user_id:I website_id:I template_id:I amount:I payment_status:S30 "
        "transaction_ref:S120 created_at:D"
    ),
}
NULLABLE = {
    "business_profiles": {"slug", "logo_url", "founder_photo_url", "about_founder", "google_map_link", "selected_template_id"},
    "business_portfolio": {"description", "image_url", "project_link"},
    "business_gallery_images": {"caption"},
    "business_reviews": {"role_or_company"},
}
FOREIGN_KEYS = {
    ("business_profiles", "user_id"): ("users.id", "CASCADE"),
    ("business_profiles", "selected_template_id"): ("templates.id", None),
    **{(name, "website_id"): ("business_profiles.id", "CASCADE") for name in (
        "business_services", "business_portfolio", "business_gallery_images",
        "business_reviews", "orders_payments",
    )},
    ("orders_payments", "user_id"): ("users.id", "CASCADE"),
    ("orders_payments", "template_id"): ("templates.id", None),
}


class ModelTests(unittest.TestCase):
    def test_tables_columns_types_nullability_and_primary_keys(self):
        self.assertEqual(set(Base.metadata.tables), set(SCHEMA))
        types = {"I": Integer, "T": Text, "J": JSON, "D": DateTime, "B": Boolean, "S": String}
        for name, spec in SCHEMA.items():
            table = Base.metadata.tables[name]
            expected = dict(item.split(":") for item in spec.split())
            with self.subTest(table=name):
                self.assertEqual(set(table.c.keys()), set(expected))
                self.assertEqual(list(table.primary_key.columns.keys()), ["id"])
                self.assertTrue(table.c.id.autoincrement)
                self.assertEqual({c.name for c in table.c if c.nullable}, NULLABLE.get(name, set()))
            for column, code in expected.items():
                with self.subTest(table=name, column=column):
                    actual = table.c[column].type
                    self.assertIs(type(actual), types[code[0]])
                    if code.startswith("S"):
                        self.assertEqual(actual.length, int(code[1:]))

    def test_foreign_keys_and_delete_rules(self):
        actual = {
            (table.name, fk.parent.name): (fk.target_fullname, fk.ondelete)
            for table in Base.metadata.tables.values() for fk in table.foreign_keys
        }
        self.assertEqual(actual, FOREIGN_KEYS)

    def test_unique_constraints_and_indexes(self):
        from sqlalchemy import UniqueConstraint
        unique = {
            (t.name, tuple(c.name for c in constraint.columns))
            for t in Base.metadata.tables.values() for constraint in t.constraints
            if isinstance(constraint, UniqueConstraint)
        }
        indexes = {
            (t.name, tuple(c.name for c in index.columns), bool(index.unique))
            for t in Base.metadata.tables.values() for index in t.indexes
        }
        self.assertEqual(unique, {("templates", ("tier_name",)), ("industry_themes", ("industry_key",)),
                                  ("orders_payments", ("transaction_ref",))})
        self.assertEqual(indexes, {
            ("users", ("email",), True), ("business_profiles", ("slug",), True),
            ("business_profiles", ("user_id",), False), ("business_profiles", ("selected_template_id",), False),
            *((name, ("website_id",), False) for name in (
                "business_services", "business_portfolio", "business_gallery_images", "business_reviews", "orders_payments")),
            ("orders_payments", ("user_id",), False), ("orders_payments", ("template_id",), False),
        })

    def test_relationship_cardinality_and_back_populates(self):
        configure_mappers()
        expected = {
            User: {"business_profiles": (BusinessProfile, True), "orders": (OrderPayment, True)},
            BusinessProfile: {
                "user": (User, False), "selected_template": (Template, False),
                "services": (BusinessService, True), "portfolio": (BusinessPortfolio, True),
                "gallery_images": (BusinessGalleryImage, True), "reviews": (BusinessReview, True),
                "orders": (OrderPayment, True),
            },
            Template: {"business_profiles": (BusinessProfile, True), "orders": (OrderPayment, True)},
            **{cls: {"website": (BusinessProfile, False)} for cls in (
                BusinessService, BusinessPortfolio, BusinessGalleryImage, BusinessReview)},
            OrderPayment: {"user": (User, False), "business_profile": (BusinessProfile, False), "template": (Template, False)},
        }
        for cls, relations in expected.items():
            for name, (target, many) in relations.items():
                with self.subTest(model=cls.__name__, relationship=name):
                    rel = inspect(cls).relationships[name]
                    self.assertIs(rel.mapper.class_, target)
                    self.assertEqual(rel.uselist, many)
                    self.assertEqual(rel.mapper.relationships[rel.back_populates].back_populates, name)

    def test_relationship_persistence_and_orphan_removal(self):
        with isolated_engine() as engine:
            Base.metadata.create_all(engine)
            with Session(engine) as db:
                user = User(name="Example", email="example@example.invalid", password_hash="placeholder")
                template = Template(tier_name="Basic", price=999, included_features=[])
                profile = BusinessProfile(user=user, company_name="Example", tagline="Example",
                                          industry="hospital", about_company="Example", contact_details={},
                                          selected_template=template)
                profile.services.append(BusinessService(title="Service", description="Description"))
                profile.portfolio.append(BusinessPortfolio(title="Project"))
                profile.gallery_images.append(BusinessGalleryImage(image_url="example"))
                profile.reviews.append(BusinessReview(client_name="Client", rating=5, comment="Example"))
                db.add(OrderPayment(user=user, business_profile=profile, template=template,
                                    amount=999, transaction_ref="test"))
                db.flush()
                self.assertEqual(len(user.business_profiles), 1)
                self.assertEqual(len(template.orders), 1)
                self.assertEqual(profile.services[0].website_id, profile.id)
                service = profile.services.pop()
                db.flush()
                self.assertTrue(inspect(service).deleted)
                db.rollback()
