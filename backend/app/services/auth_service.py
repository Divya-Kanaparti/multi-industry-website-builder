
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.user import User
from app.schemas.auth import UserRegister, UserLogin, TokenResponse, UserOut
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)
from sqlalchemy.exc import IntegrityError


def register_user(
    db: Session,
    payload: UserRegister
) -> TokenResponse:
    """Register a new user and return an access token."""

    existing_user = db.query(User).filter(
        User.email == payload.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    hashed_password = hash_password(payload.password)

    new_user = User(
        name=payload.name,
        email=payload.email,
        password_hash=hashed_password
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

    access_token = create_access_token({
        "sub": str(new_user.id),
        "email": new_user.email
    })

    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        user=UserOut.model_validate(new_user)
    )


def login_user(
    db: Session,
    payload: UserLogin
) -> TokenResponse:
    """Authenticate an existing user and return an access token."""

    # Find user by email
    user = db.query(User).filter(
        User.email == payload.email
    ).first()

    # Check credentials
    if not user or not verify_password(
        payload.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Generate JWT token
    access_token = create_access_token({
        "sub": str(user.id),
        "email": user.email
    })

    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        user=UserOut.model_validate(user)
    )
