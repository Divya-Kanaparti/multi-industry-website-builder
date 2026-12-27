

# from fastapi import APIRouter, BackgroundTasks, Depends, status
# from sqlalchemy.orm import Session

# from app.core.database import get_db
# from app.core.security import get_current_user
# from app.models.user import User

# from app.schemas.auth import (
#     UserRegister,
#     UserLogin,
#     TokenResponse,
#     UserOut,
#     ForgotPasswordRequest,
#     VerifyOTPRequest,
#     VerifyOTPResponse,
#     ResetPasswordRequest,
#     MessageResponse,
# )

# from app.services.auth_service import (
#     register_user,
#     login_user,
# )

# from app.services.password_reset_service import (
#     request_password_reset,
#     verify_reset_otp,
#     reset_user_password,
# )


# router = APIRouter(
#     prefix="/api/auth",
#     tags=["Auth"]
# )


# # User registration
# @router.post(
#     "/register",
#     response_model=TokenResponse,
#     status_code=status.HTTP_201_CREATED
# )
# def register(
#     payload: UserRegister,
#     db: Session = Depends(get_db)
# ):
#     return register_user(db, payload)


# # User login
# @router.post(
#     "/login",
#     response_model=TokenResponse
# )
# def login(
#     payload: UserLogin,
#     db: Session = Depends(get_db)
# ):
#     return login_user(db, payload)


# # Get current authenticated user
# @router.get(
#     "/me",
#     response_model=UserOut
# )
# def get_me(
#     current_user: User = Depends(get_current_user)
# ):
#     return current_user


# # Request password reset OTP
# @router.post(
#     "/forgot-password",
#     response_model=MessageResponse
# )
# def forgot_password(
#     payload: ForgotPasswordRequest,
#     background_tasks: BackgroundTasks,
#     db: Session = Depends(get_db)
# ):
#     return request_password_reset(
#         db,
#         payload,
#         background_tasks
#     )


# # Verify password reset OTP
# @router.post(
#     "/verify-otp",
#     response_model=VerifyOTPResponse
# )
# def verify_otp(
#     payload: VerifyOTPRequest,
#     db: Session = Depends(get_db)
# ):
#     return verify_reset_otp(db, payload)


# # Reset user password
# @router.post(
#     "/reset-password",
#     response_model=MessageResponse
# )
# def reset_password(
#     payload: ResetPasswordRequest,
#     db: Session = Depends(get_db)
# ):
#     return reset_user_password(db, payload)

from fastapi import APIRouter, BackgroundTasks, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User

from app.schemas.auth import (
    UserRegister,
    UserLogin,
    GoogleLoginRequest,
    TokenResponse,
    UserOut,
    ForgotPasswordRequest,
    VerifyOTPRequest,
    VerifyOTPResponse,
    ResetPasswordRequest,
    MessageResponse,
)

from app.services.auth_service import (
    register_user,
    login_user,
    login_with_google,
)

from app.services.password_reset_service import (
    request_password_reset,
    verify_reset_otp,
    reset_user_password,
)


router = APIRouter(
    prefix="/api/auth",
    tags=["Auth"]
)


# User registration
@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED
)
def register(
    payload: UserRegister,
    db: Session = Depends(get_db)
):
    return register_user(db, payload)


# Regular user login
@router.post(
    "/login",
    response_model=TokenResponse
)
def login(
    payload: UserLogin,
    db: Session = Depends(get_db)
):
    return login_user(db, payload)


# Google authentication
@router.post(
    "/google",
    response_model=TokenResponse
)
def google_login(
    payload: GoogleLoginRequest,
    db: Session = Depends(get_db)
):
    return login_with_google(db, payload)


# Get authenticated user
@router.get(
    "/me",
    response_model=UserOut
)
def get_me(
    current_user: User = Depends(get_current_user)
):
    return current_user


# Forgot password
@router.post(
    "/forgot-password",
    response_model=MessageResponse
)
def forgot_password(
    payload: ForgotPasswordRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    return request_password_reset(
        db,
        payload,
        background_tasks
    )


# Verify reset OTP
@router.post(
    "/verify-otp",
    response_model=VerifyOTPResponse
)
def verify_otp(
    payload: VerifyOTPRequest,
    db: Session = Depends(get_db)
):
    return verify_reset_otp(db, payload)


# Reset password
@router.post(
    "/reset-password",
    response_model=MessageResponse
)
def reset_password(
    payload: ResetPasswordRequest,
    db: Session = Depends(get_db)
):
    return reset_user_password(db, payload)