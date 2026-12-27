# # import hashlib
# # import hmac
# # import secrets
# # from datetime import datetime, timedelta, timezone

# # from fastapi import BackgroundTasks, HTTPException, status
# # from sqlalchemy.orm import Session

# # from app.core.config import settings
# # from app.core.security import hash_password
# # from app.models.user import User
# # from app.models.password_reset import PasswordReset

# # from app.schemas.auth import (
# #     ForgotPasswordRequest,
# #     VerifyOTPRequest,
# #     VerifyOTPResponse,
# #     ResetPasswordRequest,
# #     MessageResponse,
# # )

# # from app.services.email_service import (
# #     send_password_reset_otp,
# #     EmailServiceError,
# # )


# # GENERIC_MESSAGE = (
# #     "If your email is registered, "
# #     "an OTP will be sent to your email address."
# # )


# # # Get current UTC time for MySQL DateTime columns
# # def utc_now():
# #     return datetime.now(timezone.utc).replace(tzinfo=None)


# # # Securely hash OTPs and reset tokens
# # def hash_reset_value(user_id: int, purpose: str, value: str) -> str:

# #     secret = settings.PASSWORD_RESET_SECRET

# #     if not secret or len(secret) < 32:
# #         raise HTTPException(
# #             status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
# #             detail="Password recovery is unavailable."
# #         )

# #     message = f"{purpose}:{user_id}:{value}"

# #     return hmac.new(
# #         secret.encode("utf-8"),
# #         message.encode("utf-8"),
# #         hashlib.sha256
# #     ).hexdigest()


# # # Send email in background
# # def deliver_otp(email: str, otp: str):

# #     try:
# #         send_password_reset_otp(email, otp)

# #     except EmailServiceError:
# #         # Email service already logs delivery failures.
# #         # Do not expose account existence.
# #         pass


# # # Lock user row to prevent concurrent reset operations
# # def find_user(db: Session, email: str):

# #     return db.query(User).filter(
# #         User.email == email
# #     ).with_for_update().first()


# # # STEP 1: Request password reset OTP
# # def request_password_reset(
# #     db: Session,
# #     payload: ForgotPasswordRequest,
# #     background_tasks: BackgroundTasks
# # ) -> MessageResponse:

# #     if (
# #         not settings.PASSWORD_RESET_SECRET
# #         or len(settings.PASSWORD_RESET_SECRET) < 32
# #         or not settings.SMTP_USERNAME
# #         or not settings.SMTP_PASSWORD
# #         or not settings.SMTP_FROM_EMAIL
# #     ):
# #         raise HTTPException(
# #             status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
# #             detail="Password recovery is unavailable."
# #         )

# #     user = find_user(db, payload.email)

# #     # Do not reveal whether an account exists
# #     if not user:
# #         db.rollback()
# #         return MessageResponse(message=GENERIC_MESSAGE)

# #     now = utc_now()

# #     reset = db.query(PasswordReset).filter(
# #         PasswordReset.user_id == user.id
# #     ).with_for_update().first()

# #     if reset:

# #         # Reset hourly request window
# #         if now >= (
# #             reset.request_window_started_at
# #             + timedelta(hours=1)
# #         ):
# #             reset.request_count = 0
# #             reset.request_window_started_at = now

# #         # Maximum requests per hour
# #         if reset.request_count >= settings.OTP_MAX_REQUESTS_PER_HOUR:
# #             db.rollback()
# #             return MessageResponse(message=GENERIC_MESSAGE)

# #         # Resend cooldown
# #         if now < (
# #             reset.last_requested_at
# #             + timedelta(seconds=settings.OTP_RESEND_SECONDS)
# #         ):
# #             db.rollback()
# #             return MessageResponse(message=GENERIC_MESSAGE)

# #     else:

# #         reset = PasswordReset(
# #             user_id=user.id,
# #             expires_at=now,
# #             last_requested_at=now,
# #             request_window_started_at=now,
# #             request_count=0,
# #             failed_attempts=0
# #         )

# #         db.add(reset)

# #     # Generate a random six-digit OTP
# #     otp = f"{secrets.randbelow(1000000):06d}"

# #     reset.otp_hash = hash_reset_value(
# #         user.id,
# #         "otp",
# #         otp
# #     )

# #     reset.expires_at = now + timedelta(
# #         minutes=settings.OTP_EXPIRE_MINUTES
# #     )

# #     reset.failed_attempts = 0
# #     reset.last_requested_at = now
# #     reset.request_count += 1

# #     # Invalidate any previous reset token
# #     reset.reset_token_hash = None
# #     reset.reset_token_expires_at = None

# #     recipient = user.email

# #     db.commit()

# #     background_tasks.add_task(
# #         deliver_otp,
# #         recipient,
# #         otp
# #     )

# #     return MessageResponse(message=GENERIC_MESSAGE)


# # # STEP 2: Verify OTP
# # def verify_reset_otp(
# #     db: Session,
# #     payload: VerifyOTPRequest
# # ) -> VerifyOTPResponse:

# #     invalid_otp = HTTPException(
# #         status_code=status.HTTP_400_BAD_REQUEST,
# #         detail="Invalid or expired OTP. Please try again."
# #     )

# #     user = find_user(db, payload.email)

# #     if not user:
# #         db.rollback()
# #         raise invalid_otp

# #     reset = db.query(PasswordReset).filter(
# #         PasswordReset.user_id == user.id
# #     ).with_for_update().first()

# #     now = utc_now()

# #     if (
# #         not reset
# #         or not reset.otp_hash
# #         or reset.expires_at <= now
# #         or reset.failed_attempts >= settings.OTP_MAX_ATTEMPTS
# #     ):
# #         db.rollback()
# #         raise invalid_otp

# #     submitted_hash = hash_reset_value(
# #         user.id,
# #         "otp",
# #         payload.otp
# #     )

# #     if not hmac.compare_digest(
# #         submitted_hash,
# #         reset.otp_hash
# #     ):

# #         reset.failed_attempts += 1

# #         # Invalidate OTP after maximum failed attempts
# #         if reset.failed_attempts >= settings.OTP_MAX_ATTEMPTS:
# #             reset.otp_hash = None

# #         db.commit()

# #         raise invalid_otp

# #     # Generate secure password reset token
# #     reset_token = secrets.token_urlsafe(32)

# #     reset.reset_token_hash = hash_reset_value(
# #         user.id,
# #         "reset-token",
# #         reset_token
# #     )

# #     reset.reset_token_expires_at = now + timedelta(
# #         minutes=settings.RESET_TOKEN_EXPIRE_MINUTES
# #     )

# #     # OTP cannot be reused
# #     reset.otp_hash = None

# #     db.commit()

# #     return VerifyOTPResponse(
# #         message="OTP verified successfully.",
# #         reset_token=reset_token
# #     )


# # # STEP 3: Reset password
# # def reset_user_password(
# #     db: Session,
# #     payload: ResetPasswordRequest
# # ) -> MessageResponse:

# #     invalid_token = HTTPException(
# #         status_code=status.HTTP_400_BAD_REQUEST,
# #         detail="Invalid or expired reset token. Request a new OTP."
# #     )

# #     user = find_user(db, payload.email)

# #     if not user:
# #         db.rollback()
# #         raise invalid_token

# #     reset = db.query(PasswordReset).filter(
# #         PasswordReset.user_id == user.id
# #     ).with_for_update().first()

# #     now = utc_now()

# #     if (
# #         not reset
# #         or not reset.reset_token_hash
# #         or not reset.reset_token_expires_at
# #         or reset.reset_token_expires_at <= now
# #     ):
# #         db.rollback()
# #         raise invalid_token

# #     submitted_hash = hash_reset_value(
# #         user.id,
# #         "reset-token",
# #         payload.reset_token
# #     )

# #     if not hmac.compare_digest(
# #         submitted_hash,
# #         reset.reset_token_hash
# #     ):
# #         db.rollback()
# #         raise invalid_token

# #     # Use existing Argon2 password hashing
# #     user.password_hash = hash_password(
# #         payload.new_password
# #     )

# #     # Invalidate OTP and reset token
# #     reset.otp_hash = None
# #     reset.reset_token_hash = None
# #     reset.reset_token_expires_at = None

# #     db.commit()

# #     return MessageResponse(
# #         message="Password reset successfully. "
# #                 "You can now log in with your new password."
# #     )

# import hashlib
# import hmac
# import secrets
# from datetime import datetime, timedelta, timezone

# from fastapi import BackgroundTasks, HTTPException, status
# from sqlalchemy.orm import Session

# from app.core.config import settings
# from app.core.security import hash_password
# from app.models.user import User
# from app.models.password_reset import PasswordReset

# from app.schemas.auth import (
#     ForgotPasswordRequest,
#     VerifyOTPRequest,
#     VerifyOTPResponse,
#     ResetPasswordRequest,
#     MessageResponse,
# )

# from app.services.email_service import (
#     send_password_reset_otp,
#     EmailServiceError,
# )


# GENERIC_MESSAGE = (
#     "If your email is registered, "
#     "an OTP will be sent to your email address."
# )


# # Get current UTC time for MySQL DateTime columns
# def utc_now():
#     return datetime.now(timezone.utc).replace(tzinfo=None)


# # Securely hash OTPs and reset tokens
# def hash_reset_value(
#     user_id: int,
#     purpose: str,
#     value: str
# ) -> str:

#     secret = settings.PASSWORD_RESET_SECRET

#     if not secret or len(secret) < 32:
#         raise HTTPException(
#             status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
#             detail="Password recovery is unavailable."
#         )

#     message = f"{purpose}:{user_id}:{value}"

#     return hmac.new(
#         secret.encode("utf-8"),
#         message.encode("utf-8"),
#         hashlib.sha256
#     ).hexdigest()


# # Send email in background using Brevo
# def deliver_otp(email: str, otp: str):

#     try:
#         send_password_reset_otp(email, otp)

#     except EmailServiceError:
#         # Email service already logs delivery failures.
#         # Do not expose account existence.
#         pass


# # Lock user row to prevent concurrent reset operations
# def find_user(db: Session, email: str):

#     return db.query(User).filter(
#         User.email == email
#     ).with_for_update().first()


# # STEP 1: Request password reset OTP
# def request_password_reset(
#     db: Session,
#     payload: ForgotPasswordRequest,
#     background_tasks: BackgroundTasks
# ) -> MessageResponse:

#     # Validate password recovery and Brevo configuration
#     if (
#         not settings.PASSWORD_RESET_SECRET
#         or len(settings.PASSWORD_RESET_SECRET) < 32
#         or not settings.BREVO_API_KEY
#         or not settings.BREVO_SENDER_EMAIL
#     ):
#         raise HTTPException(
#             status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
#             detail="Password recovery is unavailable."
#         )

#     user = find_user(db, payload.email)

#     # Do not reveal whether an account exists
#     if not user:
#         db.rollback()
#         return MessageResponse(message=GENERIC_MESSAGE)

#     now = utc_now()

#     reset = db.query(PasswordReset).filter(
#         PasswordReset.user_id == user.id
#     ).with_for_update().first()

#     if reset:

#         # Reset hourly request window
#         if now >= (
#             reset.request_window_started_at
#             + timedelta(hours=1)
#         ):
#             reset.request_count = 0
#             reset.request_window_started_at = now

#         # Maximum requests per hour
#         if (
#             reset.request_count
#             >= settings.OTP_MAX_REQUESTS_PER_HOUR
#         ):
#             db.rollback()
#             return MessageResponse(message=GENERIC_MESSAGE)

#         # Resend cooldown
#         if now < (
#             reset.last_requested_at
#             + timedelta(
#                 seconds=settings.OTP_RESEND_SECONDS
#             )
#         ):
#             db.rollback()
#             return MessageResponse(message=GENERIC_MESSAGE)

#     else:

#         reset = PasswordReset(
#             user_id=user.id,
#             expires_at=now,
#             last_requested_at=now,
#             request_window_started_at=now,
#             request_count=0,
#             failed_attempts=0
#         )

#         db.add(reset)

#     # Generate a random six-digit OTP
#     otp = f"{secrets.randbelow(1000000):06d}"

#     reset.otp_hash = hash_reset_value(
#         user.id,
#         "otp",
#         otp
#     )

#     reset.expires_at = now + timedelta(
#         minutes=settings.OTP_EXPIRE_MINUTES
#     )

#     reset.failed_attempts = 0
#     reset.last_requested_at = now
#     reset.request_count += 1

#     # Invalidate any previous reset token
#     reset.reset_token_hash = None
#     reset.reset_token_expires_at = None

#     recipient = user.email

#     db.commit()

#     # Deliver OTP using the configured email service
#     background_tasks.add_task(
#         deliver_otp,
#         recipient,
#         otp
#     )

#     return MessageResponse(message=GENERIC_MESSAGE)


# # STEP 2: Verify OTP
# def verify_reset_otp(
#     db: Session,
#     payload: VerifyOTPRequest
# ) -> VerifyOTPResponse:

#     invalid_otp = HTTPException(
#         status_code=status.HTTP_400_BAD_REQUEST,
#         detail="Invalid or expired OTP. Please try again."
#     )

#     user = find_user(db, payload.email)

#     if not user:
#         db.rollback()
#         raise invalid_otp

#     reset = db.query(PasswordReset).filter(
#         PasswordReset.user_id == user.id
#     ).with_for_update().first()

#     now = utc_now()

#     if (
#         not reset
#         or not reset.otp_hash
#         or reset.expires_at <= now
#         or reset.failed_attempts >= settings.OTP_MAX_ATTEMPTS
#     ):
#         db.rollback()
#         raise invalid_otp

#     submitted_hash = hash_reset_value(
#         user.id,
#         "otp",
#         payload.otp
#     )

#     if not hmac.compare_digest(
#         submitted_hash,
#         reset.otp_hash
#     ):

#         reset.failed_attempts += 1

#         # Invalidate OTP after maximum failed attempts
#         if (
#             reset.failed_attempts
#             >= settings.OTP_MAX_ATTEMPTS
#         ):
#             reset.otp_hash = None

#         db.commit()

#         raise invalid_otp

#     # Generate secure password reset token
#     reset_token = secrets.token_urlsafe(32)

#     reset.reset_token_hash = hash_reset_value(
#         user.id,
#         "reset-token",
#         reset_token
#     )

#     reset.reset_token_expires_at = now + timedelta(
#         minutes=settings.RESET_TOKEN_EXPIRE_MINUTES
#     )

#     # OTP cannot be reused
#     reset.otp_hash = None

#     db.commit()

#     return VerifyOTPResponse(
#         message="OTP verified successfully.",
#         reset_token=reset_token
#     )


# # STEP 3: Reset password
# def reset_user_password(
#     db: Session,
#     payload: ResetPasswordRequest
# ) -> MessageResponse:

#     invalid_token = HTTPException(
#         status_code=status.HTTP_400_BAD_REQUEST,
#         detail=(
#             "Invalid or expired reset token. "
#             "Request a new OTP."
#         )
#     )

#     user = find_user(db, payload.email)

#     if not user:
#         db.rollback()
#         raise invalid_token

#     reset = db.query(PasswordReset).filter(
#         PasswordReset.user_id == user.id
#     ).with_for_update().first()

#     now = utc_now()

#     if (
#         not reset
#         or not reset.reset_token_hash
#         or not reset.reset_token_expires_at
#         or reset.reset_token_expires_at <= now
#     ):
#         db.rollback()
#         raise invalid_token

#     submitted_hash = hash_reset_value(
#         user.id,
#         "reset-token",
#         payload.reset_token
#     )

#     if not hmac.compare_digest(
#         submitted_hash,
#         reset.reset_token_hash
#     ):
#         db.rollback()
#         raise invalid_token

#     # Use existing Argon2 password hashing
#     user.password_hash = hash_password(
#         payload.new_password
#     )

#     # Invalidate OTP and reset token
#     reset.otp_hash = None
#     reset.reset_token_hash = None
#     reset.reset_token_expires_at = None

#     db.commit()

#     return MessageResponse(
#         message="Password reset successfully. "
#                 "You can now log in with your new password."
#     )


import hashlib
import hmac
import secrets
from datetime import datetime, timedelta, timezone

from fastapi import BackgroundTasks, HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import hash_password
from app.models.user import User
from app.models.password_reset import PasswordReset

from app.schemas.auth import (
    ForgotPasswordRequest,
    VerifyOTPRequest,
    VerifyOTPResponse,
    ResetPasswordRequest,
    MessageResponse,
)

from app.services.email_service import (
    send_password_reset_otp,
    EmailServiceError,
)


GENERIC_MESSAGE = (
    "If your email is registered, "
    "an OTP will be sent to your email address."
)


# Get current UTC time for MySQL DateTime columns
def utc_now():
    return datetime.now(timezone.utc).replace(tzinfo=None)


# Securely hash OTPs and reset tokens
def hash_reset_value(
    user_id: int,
    purpose: str,
    value: str
) -> str:

    secret = settings.PASSWORD_RESET_SECRET

    if not secret or len(secret) < 32:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Password recovery is unavailable."
        )

    message = f"{purpose}:{user_id}:{value}"

    return hmac.new(
        secret.encode("utf-8"),
        message.encode("utf-8"),
        hashlib.sha256
    ).hexdigest()


# Send email in background using the configured provider
def deliver_otp(email: str, otp: str):

    try:
        send_password_reset_otp(email, otp)

    except EmailServiceError:
        # Email service already logs delivery failures.
        # Do not expose account existence.
        pass


# Lock user row to prevent concurrent reset operations
def find_user(db: Session, email: str):

    return db.query(User).filter(
        User.email == email
    ).with_for_update().first()


# STEP 1: Request password reset OTP
def request_password_reset(
    db: Session,
    payload: ForgotPasswordRequest,
    background_tasks: BackgroundTasks
) -> MessageResponse:

    # Validate the password reset secret
    if (
        not settings.PASSWORD_RESET_SECRET
        or len(settings.PASSWORD_RESET_SECRET) < 32
    ):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Password recovery is unavailable."
        )

    # Validate credentials for the selected email provider
    if settings.EMAIL_PROVIDER == "brevo":
        email_configured = all([
            settings.BREVO_API_KEY,
            settings.BREVO_SENDER_EMAIL,
        ])
    elif settings.EMAIL_PROVIDER == "smtp":
        email_configured = all([
            settings.SMTP_USERNAME,
            settings.SMTP_PASSWORD,
            settings.SMTP_FROM_EMAIL,
        ])
    else:
        email_configured = False

    if not email_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Password recovery is unavailable."
        )

    user = find_user(db, payload.email)

    # Do not reveal whether an account exists
    if not user:
        db.rollback()
        return MessageResponse(message=GENERIC_MESSAGE)

    now = utc_now()

    reset = db.query(PasswordReset).filter(
        PasswordReset.user_id == user.id
    ).with_for_update().first()

    if reset:

        # Reset hourly request window
        if now >= (
            reset.request_window_started_at
            + timedelta(hours=1)
        ):
            reset.request_count = 0
            reset.request_window_started_at = now

        # Maximum requests per hour
        if (
            reset.request_count
            >= settings.OTP_MAX_REQUESTS_PER_HOUR
        ):
            db.rollback()
            return MessageResponse(message=GENERIC_MESSAGE)

        # Resend cooldown
        if now < (
            reset.last_requested_at
            + timedelta(
                seconds=settings.OTP_RESEND_SECONDS
            )
        ):
            db.rollback()
            return MessageResponse(message=GENERIC_MESSAGE)

    else:

        reset = PasswordReset(
            user_id=user.id,
            expires_at=now,
            last_requested_at=now,
            request_window_started_at=now,
            request_count=0,
            failed_attempts=0
        )

        db.add(reset)

    # Generate a random six-digit OTP
    otp = f"{secrets.randbelow(1000000):06d}"

    reset.otp_hash = hash_reset_value(
        user.id,
        "otp",
        otp
    )

    reset.expires_at = now + timedelta(
        minutes=settings.OTP_EXPIRE_MINUTES
    )

    reset.failed_attempts = 0
    reset.last_requested_at = now
    reset.request_count += 1

    # Invalidate any previous reset token
    reset.reset_token_hash = None
    reset.reset_token_expires_at = None

    recipient = user.email

    db.commit()

    # Deliver OTP using the configured email service
    background_tasks.add_task(
        deliver_otp,
        recipient,
        otp
    )

    return MessageResponse(message=GENERIC_MESSAGE)


# STEP 2: Verify OTP
def verify_reset_otp(
    db: Session,
    payload: VerifyOTPRequest
) -> VerifyOTPResponse:

    invalid_otp = HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Invalid or expired OTP. Please try again."
    )

    user = find_user(db, payload.email)

    if not user:
        db.rollback()
        raise invalid_otp

    reset = db.query(PasswordReset).filter(
        PasswordReset.user_id == user.id
    ).with_for_update().first()

    now = utc_now()

    if (
        not reset
        or not reset.otp_hash
        or reset.expires_at <= now
        or reset.failed_attempts >= settings.OTP_MAX_ATTEMPTS
    ):
        db.rollback()
        raise invalid_otp

    submitted_hash = hash_reset_value(
        user.id,
        "otp",
        payload.otp
    )

    if not hmac.compare_digest(
        submitted_hash,
        reset.otp_hash
    ):

        reset.failed_attempts += 1

        # Invalidate OTP after maximum failed attempts
        if (
            reset.failed_attempts
            >= settings.OTP_MAX_ATTEMPTS
        ):
            reset.otp_hash = None

        db.commit()

        raise invalid_otp

    # Generate secure password reset token
    reset_token = secrets.token_urlsafe(32)

    reset.reset_token_hash = hash_reset_value(
        user.id,
        "reset-token",
        reset_token
    )

    reset.reset_token_expires_at = now + timedelta(
        minutes=settings.RESET_TOKEN_EXPIRE_MINUTES
    )

    # OTP cannot be reused
    reset.otp_hash = None

    db.commit()

    return VerifyOTPResponse(
        message="OTP verified successfully.",
        reset_token=reset_token
    )


# STEP 3: Reset password
def reset_user_password(
    db: Session,
    payload: ResetPasswordRequest
) -> MessageResponse:

    invalid_token = HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=(
            "Invalid or expired reset token. "
            "Request a new OTP."
        )
    )

    user = find_user(db, payload.email)

    if not user:
        db.rollback()
        raise invalid_token

    reset = db.query(PasswordReset).filter(
        PasswordReset.user_id == user.id
    ).with_for_update().first()

    now = utc_now()

    if (
        not reset
        or not reset.reset_token_hash
        or not reset.reset_token_expires_at
        or reset.reset_token_expires_at <= now
    ):
        db.rollback()
        raise invalid_token

    submitted_hash = hash_reset_value(
        user.id,
        "reset-token",
        payload.reset_token
    )

    if not hmac.compare_digest(
        submitted_hash,
        reset.reset_token_hash
    ):
        db.rollback()
        raise invalid_token

    # Use existing Argon2 password hashing
    user.password_hash = hash_password(
        payload.new_password
    )

    # Invalidate OTP and reset token
    reset.otp_hash = None
    reset.reset_token_hash = None
    reset.reset_token_expires_at = None

    db.commit()

    return MessageResponse(
        message="Password reset successfully. "
                "You can now log in with your new password."
    )
