from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base


class PasswordReset(Base):
    __tablename__ = "password_resets"

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        primary_key=True
    )

    otp_hash: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True
    )

    expires_at: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False
    )

    failed_attempts: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0
    )

    reset_token_hash: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
        unique=True
    )

    reset_token_expires_at: Mapped[datetime | None] = mapped_column(
        DateTime,
        nullable=True
    )

    last_requested_at: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False
    )

    request_count: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0
    )

    request_window_started_at: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=False
    )