
# from datetime import datetime, timedelta, timezone

# from argon2 import PasswordHasher
# from argon2.exceptions import (
#     VerifyMismatchError,
#     VerificationError,
#     InvalidHashError
# )

# from jose import jwt, JWTError

# from fastapi import Depends, HTTPException, status
# from fastapi.security import OAuth2PasswordBearer
# from sqlalchemy.orm import Session

# from app.core.config import settings
# from app.core.database import get_db
# from app.models.user import User


# # Password hashing configuration
# password_hasher = PasswordHasher()


# def hash_password(plain_password: str) -> str:
#     """Generate an Argon2 password hash."""
#     return password_hasher.hash(plain_password)


# def verify_password(
#     plain_password: str,
#     password_hash: str
# ) -> bool:
#     """Verify a plain password against its stored hash."""
#     try:
#         return password_hasher.verify(
#             password_hash,
#             plain_password
#         )
#     except (
#         VerifyMismatchError,
#         VerificationError,
#         InvalidHashError
#     ):
#         return False


# # JWT authentication configuration
# oauth2_scheme = OAuth2PasswordBearer(
#     tokenUrl="/api/auth/login"
# )


# def create_access_token(
#     data: dict,
#     expires_delta: timedelta | None = None
# ) -> str:
#     """Create a signed JWT access token."""

#     to_encode = data.copy()

#     if expires_delta is None:
#         expires_delta = timedelta(
#             minutes=settings.JWT_EXPIRE_MINUTES
#         )

#     expire = datetime.now(timezone.utc) + expires_delta

#     to_encode.update({
#         "exp": expire
#     })

#     encoded_jwt = jwt.encode(
#         to_encode,
#         settings.JWT_SECRET,
#         algorithm=settings.JWT_ALGORITHM
#     )

#     return encoded_jwt


# def decode_access_token(token: str) -> dict:
#     """Decode and validate a JWT token."""

#     return jwt.decode(
#         token,
#         settings.JWT_SECRET,
#         algorithms=[settings.JWT_ALGORITHM]
#     )


# def get_current_user(
#     token: str = Depends(oauth2_scheme),
#     db: Session = Depends(get_db)
# ) -> User:

#     credentials_exception = HTTPException(
#         status_code=status.HTTP_401_UNAUTHORIZED,
#         detail="Not authenticated",
#         headers={"WWW-Authenticate": "Bearer"}
#     )

#     try:
#         payload = decode_access_token(token)

#         user_id = payload.get("sub")

#         if user_id is None:
#             raise credentials_exception

#         user_id = int(user_id)
#         if user_id <= 0:
#             raise credentials_exception

#     except (JWTError, ValueError, TypeError):
#         raise credentials_exception

#     user = db.query(User).filter(
#         User.id == user_id
#     ).first()

#     if user is None:
#         raise credentials_exception

#     return user

from datetime import datetime, timedelta, timezone

from argon2 import PasswordHasher
from argon2.exceptions import (
    VerifyMismatchError,
    VerificationError,
    InvalidHashError
)

from jose import jwt, JWTError

from fastapi import Depends, HTTPException, status
from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.models.user import User


# Password hashing configuration
password_hasher = PasswordHasher()


def hash_password(plain_password: str) -> str:
    """Generate an Argon2 password hash."""

    return password_hasher.hash(plain_password)


def verify_password(
    plain_password: str,
    password_hash: str
) -> bool:
    """Verify a password against its stored hash."""

    try:
        return password_hasher.verify(
            password_hash,
            plain_password
        )

    except (
        VerifyMismatchError,
        VerificationError,
        InvalidHashError
    ):
        return False


# Bearer token authentication
bearer_scheme = HTTPBearer(
    auto_error=False,
    bearerFormat="JWT"
)


def get_bearer_token(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        bearer_scheme
    )
) -> str:

    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"}
        )

    return credentials.credentials


def create_access_token(
    data: dict,
    expires_delta: timedelta | None = None
) -> str:
    """Create a signed JWT access token."""

    to_encode = data.copy()

    if expires_delta is None:
        expires_delta = timedelta(
            minutes=settings.JWT_EXPIRE_MINUTES
        )

    expire = datetime.now(timezone.utc) + expires_delta

    to_encode.update({
        "exp": expire
    })

    return jwt.encode(
        to_encode,
        settings.JWT_SECRET,
        algorithm=settings.JWT_ALGORITHM
    )


def decode_access_token(token: str) -> dict:
    """Decode and validate a JWT token."""

    return jwt.decode(
        token,
        settings.JWT_SECRET,
        algorithms=[settings.JWT_ALGORITHM]
    )


def get_current_user(
    token: str = Depends(get_bearer_token),
    db: Session = Depends(get_db)
) -> User:

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Not authenticated",
        headers={"WWW-Authenticate": "Bearer"}
    )

    try:
        payload = decode_access_token(token)

        user_id = payload.get("sub")

        if user_id is None:
            raise credentials_exception

        user_id = int(user_id)

        if user_id <= 0:
            raise credentials_exception

    except (JWTError, ValueError, TypeError):
        raise credentials_exception

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:
        raise credentials_exception

    return user