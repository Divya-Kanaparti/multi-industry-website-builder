# """
# User SQLAlchemy Model (app/models/user.py)
# Owner: Member 4 (Database & Deployment)

# Table: `users` (Section 3.3 Database Schema Design)
# Columns:
# - `id`: Integer, Primary Key, auto-increment
# - `name`: String(120), nullable=False
# - `email`: String(255), nullable=False, UNIQUE index
# - `password_hash`: String(255), nullable=False (stores Argon2 hash — NEVER plaintext!)
# - `created_at`: DateTime, server_default=func.now()

# Relationships:
# - `business_profiles`: one-to-many -> `BusinessProfile`
# - `orders`: one-to-many -> `OrderPayment`

# TODO: Define the `User(Base)` SQLAlchemy model class with these exact fields & constraints.
# """

from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    func
)
from sqlalchemy.orm import relationship

from app.core.database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    name = Column(
        String(120),
        nullable=False
    )

    email = Column(
        String(255),
        unique=True,
        nullable=False
    )

    password_hash = Column(
        String(255),
        nullable=False
    )

    created_at = Column(
        DateTime,
        nullable=False,
        server_default=func.now()
    )

    business_profiles = relationship(
        "BusinessProfile",
        back_populates="user"
    )

    orders = relationship(
        "OrderPayment",
        back_populates="user"
    )