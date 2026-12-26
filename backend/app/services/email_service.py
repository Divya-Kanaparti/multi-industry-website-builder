import logging
import smtplib
import ssl

from email.message import EmailMessage
from email.utils import formataddr

from app.core.config import settings


logger = logging.getLogger(__name__)


class EmailServiceError(Exception):
    """Raised when an email cannot be delivered."""
    pass


def send_password_reset_otp(to_email: str, otp: str) -> None:
    """
    Send a password reset OTP to the user's registered email.
    """

    if not all([
        settings.SMTP_USERNAME,
        settings.SMTP_PASSWORD,
        settings.SMTP_FROM_EMAIL,
    ]):
        raise EmailServiceError(
            "Email service is not configured."
        )

    message = EmailMessage()

    message["Subject"] = "SiteForge - Password Reset OTP"

    message["From"] = formataddr((
        settings.SMTP_FROM_NAME,
        settings.SMTP_FROM_EMAIL,
    ))

    message["To"] = to_email

    message.set_content(
        f"""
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
    )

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

        logger.info("Password reset email sent successfully.")

    except (smtplib.SMTPException, OSError, ValueError) as exc:

        logger.error(
            "Email delivery failed: %s",
            type(exc).__name__,
        )

        raise EmailServiceError(
            "Unable to send OTP email. Please try again later."
        ) from None