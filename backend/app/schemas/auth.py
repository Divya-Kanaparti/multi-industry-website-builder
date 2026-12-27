
# from datetime import datetime

# from pydantic import BaseModel, EmailStr, Field, ConfigDict


# # User registration request
# class UserRegister(BaseModel):
#     name: str = Field(min_length=2, max_length=120)
#     email: EmailStr
#     password: str = Field(min_length=6)


# # User login request
# class UserLogin(BaseModel):
#     email: EmailStr
#     password: str


# # User response
# class UserOut(BaseModel):
#     id: int
#     name: str
#     email: EmailStr
#     created_at: datetime

#     model_config = ConfigDict(from_attributes=True)


# # Authentication response
# class TokenResponse(BaseModel):
#     access_token: str
#     token_type: str = "bearer"
#     user: UserOut


# # Forgot password request
# class ForgotPasswordRequest(BaseModel):
#     email: EmailStr


# # Verify OTP request
# class VerifyOTPRequest(BaseModel):
#     email: EmailStr
#     otp: str = Field(pattern=r"^[0-9]{6}$")


# # Successful OTP verification response
# class VerifyOTPResponse(BaseModel):
#     message: str
#     reset_token: str


# # Reset password request
# class ResetPasswordRequest(BaseModel):
#     email: EmailStr
#     reset_token: str = Field(min_length=32, max_length=256)
#     new_password: str = Field(min_length=6, max_length=128)


# # General message response
# class MessageResponse(BaseModel):
#     message: str

from datetime import datetime

from pydantic import BaseModel, EmailStr, Field, ConfigDict


# Regular user registration
class UserRegister(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=6)


# Regular user login
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# Google authentication
class GoogleLoginRequest(BaseModel):
    credential: str = Field(min_length=1, max_length=8192)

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
    otp: str = Field(pattern=r"^[0-9]{6}$")


# OTP verification response
class VerifyOTPResponse(BaseModel):
    message: str
    reset_token: str


# Reset password request
class ResetPasswordRequest(BaseModel):
    email: EmailStr
    reset_token: str = Field(min_length=32, max_length=256)
    new_password: str = Field(min_length=6, max_length=128)


# General message response
class MessageResponse(BaseModel):
    message: str