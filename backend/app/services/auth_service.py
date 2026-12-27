
# from sqlalchemy.orm import Session
# from fastapi import HTTPException, status

# from app.models.user import User
# from app.schemas.auth import UserRegister, UserLogin, TokenResponse, UserOut
# from app.core.security import (
#     hash_password,
#     verify_password,
#     create_access_token
# )
# from sqlalchemy.exc import IntegrityError


# def register_user(
#     db: Session,
#     payload: UserRegister
# ) -> TokenResponse:
#     """Register a new user and return an access token."""

#     existing_user = db.query(User).filter(
#         User.email == payload.email
#     ).first()

#     if existing_user:
#         raise HTTPException(
#             status_code=status.HTTP_409_CONFLICT,
#             detail="Email already registered"
#         )

#     hashed_password = hash_password(payload.password)

#     new_user = User(
#         name=payload.name,
#         email=payload.email,
#         password_hash=hashed_password
#     )

#     try:
#         db.add(new_user)
#         db.commit()
#         db.refresh(new_user)

#     except IntegrityError:
#         db.rollback()
#         raise HTTPException(
#             status_code=status.HTTP_409_CONFLICT,
#             detail="Email already registered"
#         )

#     except Exception:
#         db.rollback()
#         raise

#     access_token = create_access_token({
#         "sub": str(new_user.id),
#         "email": new_user.email
#     })

#     return TokenResponse(
#         access_token=access_token,
#         token_type="bearer",
#         user=UserOut.model_validate(new_user)
#     )


# def login_user(
#     db: Session,
#     payload: UserLogin
# ) -> TokenResponse:
#     """Authenticate an existing user and return an access token."""

#     # Find user by email
#     user = db.query(User).filter(
#         User.email == payload.email
#     ).first()

#     # Check credentials
#     if not user or not verify_password(
#         payload.password,
#         user.password_hash
#     ):
#         raise HTTPException(
#             status_code=status.HTTP_401_UNAUTHORIZED,
#             detail="Invalid email or password",
#             headers={"WWW-Authenticate": "Bearer"}
#         )

#     # Generate JWT token
#     access_token = create_access_token({
#         "sub": str(user.id),
#         "email": user.email
#     })

#     return TokenResponse(
#         access_token=access_token,
#         token_type="bearer",
#         user=UserOut.model_validate(user)
#     )


from fastapi import HTTPException, status

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from google.auth.exceptions import GoogleAuthError, TransportError

from email_validator import validate_email, EmailNotValidError

from app.core.config import settings
from app.models.user import User

from app.schemas.auth import (
    UserRegister,
    UserLogin,
    GoogleLoginRequest,
    TokenResponse,
    UserOut,
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
)


# Generate SiteForge JWT response
def build_token_response(user: User) -> TokenResponse:
    access_token = create_access_token({
        "sub": str(user.id),
        "email": user.email,
    })

    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        user=UserOut.model_validate(user)
    )


# Regular registration
def register_user(
    db: Session,
    payload: UserRegister
) -> TokenResponse:

    existing_user = db.query(User).filter(
        User.email == payload.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    new_user = User(
        name=payload.name,
        email=payload.email,
        password_hash=hash_password(payload.password)
    )

    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    except Exception:
        db.rollback()
        raise

    return build_token_response(new_user)


# Regular email/password login
def login_user(
    db: Session,
    payload: UserLogin
) -> TokenResponse:

    user = db.query(User).filter(
        User.email == payload.email
    ).first()

    if (
        not user
        or not user.password_hash
        or not verify_password(
            payload.password,
            user.password_hash
        )
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )

    return build_token_response(user)


# Google OAuth authentication
def login_with_google(
    db: Session,
    payload: GoogleLoginRequest
) -> TokenResponse:

    # Check Google configuration
    if not settings.GOOGLE_CLIENT_ID:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google login is not configured"
        )

    # Verify Google ID token
    try:
        google_user = id_token.verify_oauth2_token(
            payload.credential,
            google_requests.Request(),
            settings.GOOGLE_CLIENT_ID
        )

    except TransportError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to contact Google. Please try again."
        )

    except (ValueError, GoogleAuthError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired Google credential"
        )

    # Extract verified Google account details
    google_sub = google_user.get("sub")
    raw_email = google_user.get("email")
    email_verified = google_user.get("email_verified")

    if (
        not isinstance(google_sub, str)
        or not google_sub
        or len(google_sub) > 255
        or not isinstance(raw_email, str)
        or email_verified is not True
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Google account verification failed"
        )

    # Validate and normalize email
    try:
        email = validate_email(
            raw_email,
            check_deliverability=False
        ).normalized

    except EmailNotValidError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Google account email is invalid"
        )

    if len(email) > 255:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email address is too long"
        )

    # Accept verified Gmail and Google Workspace accounts
    if (
        not email.lower().endswith("@gmail.com")
        and not google_user.get("hd")
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please use a Gmail or Google Workspace account"
        )

    name = (
        str(google_user.get("name") or "").strip()
        or email.split("@")[0]
    )[:120]

    try:
        # Returning Google user
        user = db.query(User).filter(
            User.google_sub == google_sub
        ).first()

        if user:
            # Do not silently change account recovery email
            if user.email.lower() != email.lower():
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Google account email has changed. Contact support."
                )

            return build_token_response(user)

        # Check whether this email already has a SiteForge account
        existing_user = db.query(User).filter(
            User.email == email
        ).with_for_update().first()

        if existing_user:

            # Handle concurrent sign-in
            if existing_user.google_sub == google_sub:
                return build_token_response(existing_user)

            # Do not link a different Google account
            if existing_user.google_sub:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Email is linked to another Google account"
                )

            # Require existing SiteForge password before linking
            if not payload.password:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="GOOGLE_LINK_PASSWORD_REQUIRED"
                )

            if (
                not existing_user.password_hash
                or not verify_password(
                    payload.password,
                    existing_user.password_hash
                )
            ):
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Incorrect SiteForge password"
                )

            # Securely link existing account
            existing_user.google_sub = google_sub

            db.commit()
            db.refresh(existing_user)

            return build_token_response(existing_user)

        # New Google-only user
        new_user = User(
            name=name,
            email=email,
            password_hash=None,
            google_sub=google_sub,
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return build_token_response(new_user)

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Account already exists. Please try signing in again."
        )

    except Exception:
        db.rollback()
        raise