# import logging
# import smtplib
# import ssl

# from email.message import EmailMessage
# from email.utils import formataddr

# from app.core.config import settings


# logger = logging.getLogger(__name__)


# class EmailServiceError(Exception):
#     """Raised when an email cannot be delivered."""
#     pass


# def send_password_reset_otp(to_email: str, otp: str) -> None:
#     """
#     Send a password reset OTP to the user's registered email.
#     """

#     if not all([
#         settings.SMTP_USERNAME,
#         settings.SMTP_PASSWORD,
#         settings.SMTP_FROM_EMAIL,
#     ]):
#         raise EmailServiceError(
#             "Email service is not configured."
#         )

#     message = EmailMessage()

#     message["Subject"] = "SiteForge - Password Reset OTP"

#     message["From"] = formataddr((
#         settings.SMTP_FROM_NAME,
#         settings.SMTP_FROM_EMAIL,
#     ))

#     message["To"] = to_email

#     message.set_content(
#         f"""
# Hello,

# We received a request to reset your SiteForge account password.

# Your One-Time Password (OTP) is:

# {otp}

# This OTP is valid for {settings.OTP_EXPIRE_MINUTES} minutes.

# For your security, do not share this OTP with anyone.

# If you did not request a password reset, you can ignore this email.

# Regards,
# SiteForge Team
# """
#     )

#     ssl_context = ssl.create_default_context()

#     try:
#         with smtplib.SMTP(
#             settings.SMTP_HOST,
#             settings.SMTP_PORT,
#             timeout=settings.SMTP_TIMEOUT_SECONDS,
#         ) as server:

#             server.ehlo()

#             server.starttls(context=ssl_context)

#             server.ehlo()

#             server.login(
#                 settings.SMTP_USERNAME,
#                 settings.SMTP_PASSWORD,
#             )

#             server.send_message(message)

#         logger.info("Password reset email sent successfully.")

#     except (smtplib.SMTPException, OSError, ValueError) as exc:

#         logger.error(
#             "Email delivery failed: %s",
#             type(exc).__name__,
#         )

#         raise EmailServiceError(
#             "Unable to send OTP email. Please try again later."
#         ) from None

import json
import logging
import smtplib
import ssl

from email.message import EmailMessage
from email.utils import formataddr

from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

from app.core.config import settings


logger = logging.getLogger(__name__)


class EmailServiceError(Exception):
    """Raised when an email cannot be delivered."""
    pass


def send_password_reset_otp(to_email: str, otp: str) -> None:
    """
    Send password reset OTP using the configured email provider.
    """

    subject = "SiteForge - Password Reset OTP"

    body = f"""
Hello,

We received a request to reset your SiteForge account password.

Your One-Time Password (OTP) is:

{otp}

This OTP is valid for {settings.OTP_EXPIRE_MINUTES} minutes.

For your security, do not share this OTP with anyone.

If you did not request a password reset, you can ignore this email.

Regards,
SiteForge Team
"""

    # Use Brevo Email API for deployment
    if settings.EMAIL_PROVIDER == "brevo":
        send_with_brevo(to_email, subject, body)

    # Use Gmail SMTP for local development
    elif settings.EMAIL_PROVIDER == "smtp":
        send_with_smtp(to_email, subject, body)

    else:
        raise EmailServiceError(
            "Invalid email provider configuration."
        )


def send_with_brevo(
    to_email: str,
    subject: str,
    body: str,
) -> None:
    """
    Send email using Brevo HTTPS API.
    Compatible with Render Free Tier.
    """

    if not all([
        settings.BREVO_API_KEY,
        settings.BREVO_SENDER_EMAIL,
    ]):
        raise EmailServiceError(
            "Brevo email service is not configured."
        )

    payload = {
        "sender": {
            "name": settings.BREVO_SENDER_NAME,
            "email": settings.BREVO_SENDER_EMAIL,
        },
        "to": [
            {
                "email": to_email,
            }
        ],
        "subject": subject,
        "textContent": body,
    }

    request = Request(
        url="https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "accept": "application/json",
            "content-type": "application/json",
            "api-key": settings.BREVO_API_KEY,
        },
        method="POST",
    )

    try:
        with urlopen(
            request,
            timeout=settings.BREVO_TIMEOUT_SECONDS,
        ) as response:

            if response.status != 201:
                raise EmailServiceError(
                    "Brevo did not accept the email."
                )

        logger.info(
            "Password reset email accepted by Brevo."
        )

    except HTTPError as exc:

        logger.error(
            "Brevo API error. HTTP status: %s",
            exc.code,
        )

        raise EmailServiceError(
            "Unable to send OTP email. Please try again later."
        ) from None

    except (URLError, OSError, ValueError) as exc:

        logger.error(
            "Brevo email delivery failed: %s",
            type(exc).__name__,
        )

        raise EmailServiceError(
            "Unable to send OTP email. Please try again later."
        ) from None


def send_with_smtp(
    to_email: str,
    subject: str,
    body: str,
) -> None:
    """
    Send email using Gmail SMTP for local development.
    """

    if not all([
        settings.SMTP_USERNAME,
        settings.SMTP_PASSWORD,
        settings.SMTP_FROM_EMAIL,
    ]):
        raise EmailServiceError(
            "SMTP email service is not configured."
        )

    message = EmailMessage()

    message["Subject"] = subject

    message["From"] = formataddr((
        settings.SMTP_FROM_NAME,
        settings.SMTP_FROM_EMAIL,
    ))

    message["To"] = to_email

    message.set_content(body)

    ssl_context = ssl.create_default_context()

    try:
        with smtplib.SMTP(
            settings.SMTP_HOST,
            settings.SMTP_PORT,
            timeout=settings.SMTP_TIMEOUT_SECONDS,
        ) as server:

            server.ehlo()

            server.starttls(context=ssl_context)

            server.ehlo()

            server.login(
                settings.SMTP_USERNAME,
                settings.SMTP_PASSWORD,
            )

            server.send_message(message)

        logger.info(
            "Password reset email sent successfully using SMTP."
        )

    except (
        smtplib.SMTPException,
        OSError,
        ValueError,
    ) as exc:

        logger.error(
            "SMTP email delivery failed: %s",
            type(exc).__name__,
        )

        raise EmailServiceError(
            "Unable to send OTP email. Please try again later."
        ) from None