# from datetime import datetime

# from sqlalchemy import DateTime, Integer, String, func
# from sqlalchemy.orm import Mapped, mapped_column, relationship

# from .base import Base


# class User(Base):
#     __tablename__ = "users"

#     id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
#     name: Mapped[str] = mapped_column(String(120), nullable=False)
#     email: Mapped[str] = mapped_column(String(255), nullable=False, unique=True, index=True)
#     password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
#     created_at: Mapped[datetime] = mapped_column(DateTime, nullable=False, server_default=func.now())

#     business_profiles: Mapped[list["BusinessProfile"]] = relationship(
#         back_populates="user", cascade="all, delete-orphan", passive_deletes=True
#     )
#     orders: Mapped[list["OrderPayment"]] = relationship(
#         back_populates="user", cascade="all, delete", passive_deletes=True
#     )


from datetime import datetime


from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import DateTime, Integer, String, UniqueConstraint, func
from .base import Base


class User(Base):
    __tablename__ = "users"
    __table_args__ = (
    UniqueConstraint("google_sub", name="uq_users_google_sub"),
)

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    name: Mapped[str] = mapped_column(
        String(120),
        nullable=False
    )

    email: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
        unique=True,
        index=True
    )

    # Optional for Google-only accounts
    password_hash: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True
    )

    # Unique Google account identifier
    google_sub: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
        unique=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False,
        server_default=func.now()
    )

    business_profiles: Mapped[list["BusinessProfile"]] = relationship(
        back_populates="user",
        cascade="all, delete-orphan",
        passive_deletes=True
    )

    orders: Mapped[list["OrderPayment"]] = relationship(
        back_populates="user",
        cascade="all, delete",
        passive_deletes=True
    )