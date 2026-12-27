
import re

from datetime import datetime

from pydantic import (
    BaseModel,
    EmailStr,
    Field,
    ConfigDict,
    field_validator,
)


# Common password validation
def validate_strong_password(password: str) -> str:

    if len(password) < 8:
        raise ValueError(
            "Password must be at least 8 characters."
        )

    if len(password) > 128:
        raise ValueError(
            "Password cannot exceed 128 characters."
        )

    if not re.search(r"[A-Z]", password):
        raise ValueError(
            "Password must contain at least one uppercase letter."
        )

    if not re.search(r"[a-z]", password):
        raise ValueError(
            "Password must contain at least one lowercase letter."
        )

    if not re.search(r"[0-9]", password):
        raise ValueError(
            "Password must contain at least one number."
        )

    if not re.search(
        r"[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]",
        password,
    ):
        raise ValueError(
            "Password must contain at least one special character."
        )

    return password


# Regular user registration
class UserRegister(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=120,
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128,
    )

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        return validate_strong_password(value)


# Regular user login
class UserLogin(BaseModel):

    email: EmailStr
    password: str


# Google authentication
class GoogleLoginRequest(BaseModel):

    credential: str = Field(
        min_length=1,
        max_length=8192,
    )

    # Only required when linking an existing password account
    password: str | None = Field(default=None)


# User response
class UserOut(BaseModel):

    id: int
    name: str
    email: EmailStr
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Authentication response
class TokenResponse(BaseModel):

    access_token: str
    token_type: str = "bearer"
    user: UserOut


# Forgot password request
class ForgotPasswordRequest(BaseModel):

    email: EmailStr


# OTP verification request
class VerifyOTPRequest(BaseModel):

    email: EmailStr

    otp: str = Field(
        pattern=r"^[0-9]{6}$",
    )


# OTP verification response
class VerifyOTPResponse(BaseModel):

    message: str
    reset_token: str


# Reset password request
class ResetPasswordRequest(BaseModel):

    email: EmailStr

    reset_token: str = Field(
        min_length=32,
        max_length=256,
    )

    new_password: str = Field(
        min_length=8,
        max_length=128,
    )

    @field_validator("new_password")
    @classmethod
    def validate_new_password(cls, value: str) -> str:
        return validate_strong_password(value)


# General message response
class MessageResponse(BaseModel):

    message: str