from decimal import Decimal
import pytest
from sqlalchemy import create_engine, event, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import sessionmaker
import database
from database import Base
from models import BusinessProfile, GalleryImage, IndustryTheme, OrderPayment, Review, Service, Template, User
from seed_data import seed_data

@pytest.fixture
def db(tmp_path, monkeypatch):
    path = tmp_path / "test.sqlite"
    url = f"sqlite:///{path.as_posix()}"
    engine = create_engine(url, connect_args={"check_same_thread": False})
    @event.listens_for(engine, "connect")
    def enable_foreign_keys(connection, _record):
        connection.execute("PRAGMA foreign_keys=ON")
    Base.metadata.create_all(engine)
    Session = sessionmaker(engine, expire_on_commit=False)
    monkeypatch.setattr(database, "SessionLocal", Session)
    with Session() as session:
        yield session
    engine.dispose()

def test_imports_schema_and_crud(db):
    theme = IndustryTheme(industry_key="test", primary_color="#000000", secondary_color="#ffffff", accent_color="#ff0000", font_style="Inter", icon_style="line")
    user = User(name="A", email="a@example.com", password_hash="hash")
    db.add_all([theme, user]); db.flush()
    business = BusinessProfile(user_id=user.id, company_name="Example", industry="IT", theme_id=theme.id)
    db.add(business); db.flush()
    service = Service(business_id=business.id, title="Build", description="Sites")
    gallery = GalleryImage(business_id=business.id, image_url="https://example.com/x.png")
    db.add_all([service, gallery]); db.commit()
    assert db.scalar(select(Service).where(Service.business_id == business.id)).title == "Build"
    assert business.theme.industry_key == "test"
    assert len(business.gallery_images) == 1

def test_unique_email_slug_and_unpublished_null_slug(db):
    u = User(name="A", email="same@example.com", password_hash="x"); db.add(u); db.commit()
    db.add(User(name="B", email="same@example.com", password_hash="x"))
    with pytest.raises(IntegrityError): db.commit()
    db.rollback()
    u2 = User(name="C", email="c@example.com", password_hash="x"); db.add(u2); db.flush()
    one = BusinessProfile(user_id=u2.id, company_name="One", industry="x")
    db.add(one); db.commit()
    assert one.slug is None and one.is_published is False

def test_checks_and_payment_restrict(db):
    user = User(name="A", email="pay@example.com", password_hash="x")
    template = Template(tier_name="Basic", price=Decimal("999.00"), included_features=[])
    db.add_all([user, template]); db.flush()
    business = BusinessProfile(user_id=user.id, company_name="One", industry="x"); db.add(business); db.flush()
    db.add(OrderPayment(user_id=user.id, website_id=business.id, template_id=template.id, amount=Decimal("999.00"), payment_status="pending")); db.commit()
    db.delete(business)
    with pytest.raises(IntegrityError): db.commit()
    db.rollback()
    bad = Review(business_id=business.id, customer_name="C", review_text="No", rating=6)
    db.add(bad)
    with pytest.raises(IntegrityError): db.commit()
    db.rollback()

def test_seed_is_idempotent(db):
    seed_data()
    seed_data()
    assert db.query(Template).count() == 4
    assert db.query(IndustryTheme).count() == 4
