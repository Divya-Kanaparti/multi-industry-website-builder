import pytest

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool


@pytest.fixture
def client():
    from app.main import app
    from app.core.database import get_db, engine
    from app.models import Base

    # Prevent accidental use of the MySQL database
    assert engine.dialect.name == "sqlite"

    test_engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool
    )

    TestingSessionLocal = sessionmaker(
        bind=test_engine,
        autocommit=False,
        autoflush=False
    )

    Base.metadata.create_all(bind=test_engine)

    def override_get_db():
        db = TestingSessionLocal()

        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    try:
        with TestClient(app) as test_client:
            yield test_client
    finally:
        app.dependency_overrides.pop(get_db, None)
        Base.metadata.drop_all(bind=test_engine)
        test_engine.dispose()


# Sample test user
TEST_USER = {
    "name": "Automated Test User",
    "email": "automated.test@example.com",
    "password": "TestPassword@123"
}


# Helper function for registration
def register_user(client):
    return client.post(
        "/api/auth/register",
        json=TEST_USER
    )


# Helper function for login
def login_user(client):
    return client.post(
        "/api/auth/login",
        json={
            "email": TEST_USER["email"],
            "password": TEST_USER["password"]
        }
    )


# TEST 1: Health check
def test_health_check(client):
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


# TEST 2: Successful registration
def test_register_user(client):
    response = register_user(client)

    assert response.status_code == 201


# TEST 3: Duplicate registration
def test_duplicate_registration(client):
    assert register_user(client).status_code == 201

    response = register_user(client)

    assert response.status_code == 409


# TEST 4: Invalid email
def test_invalid_email(client):
    response = client.post(
        "/api/auth/register",
        json={
            **TEST_USER,
            "email": "invalid-email"
        }
    )

    assert response.status_code == 422


# TEST 5: Successful login
def test_login_success(client):
    assert register_user(client).status_code == 201

    response = login_user(client)

    assert response.status_code == 200
    assert "access_token" in response.json()


# TEST 6: Incorrect password
def test_login_wrong_password(client):
    assert register_user(client).status_code == 201

    response = client.post(
        "/api/auth/login",
        json={
            "email": TEST_USER["email"],
            "password": "WrongPassword@123"
        }
    )

    assert response.status_code == 401


# TEST 7: Get authenticated user
def test_get_current_user(client):
    assert register_user(client).status_code == 201

    login_response = login_user(client)

    assert login_response.status_code == 200

    token = login_response.json()["access_token"]

    response = client.get(
        "/api/auth/me",
        headers={
            "Authorization": f"Bearer {token}"
        }
    )

    assert response.status_code == 200
    assert response.json()["email"] == TEST_USER["email"]


# TEST 8: Missing authorization token
def test_missing_token(client):
    response = client.get("/api/auth/me")

    assert response.status_code in (401, 403)


# TEST 9: Invalid authorization token
def test_invalid_token(client):
    response = client.get(
        "/api/auth/me",
        headers={
            "Authorization": "Bearer invalid-token"
        }
    )

    assert response.status_code in (401, 403)