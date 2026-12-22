"""
Security Helpers: Argon2 Password Hashing & JWT Auth (app/core/security.py)
Owner: Member 3 (Backend & APIs)

TODO: What to implement in this file:
1. Configure Argon2 password hashing (`argon2.PasswordHasher()` or `passlib.context.CryptContext(schemes=["argon2"])`):
   - `hash_password(plain_password: str) -> str`
   - `verify_password(plain_password: str, password_hash: str) -> bool`
2. Implement JWT token helpers using `python-jose` (`jose.jwt`):
   - `create_access_token(data: dict, expires_delta: timedelta | None = None) -> str`
   - `decode_access_token(token: str) -> dict`
3. Implement FastAPI auth dependency `get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User`:
   - Use `HTTPBearer` or `OAuth2PasswordBearer(tokenUrl="/api/auth/login")`.
   - Decode JWT, extract `user_id` (`sub`), query `User` from MySQL.
   - Raise `HTTPException(status_code=401, detail="Not authenticated")` if invalid/expired or user missing.
"""
