"""
Authentication Service (app/services/auth_service.py)
Owner: Member 3 (Backend & APIs)

TODO: What to implement in this file:
1. `register_user(db: Session, payload: UserRegister) -> TokenResponse`:
   - Check if `email` already exists in `users` -> raise HTTP 409 Conflict.
   - Hash password using Argon2 (`hash_password(payload.password)`).
   - Insert `User` row, commit, refresh.
   - Generate JWT via `create_access_token({"sub": str(user.id), "email": user.email})`.
   - Return `TokenResponse`.
2. `login_user(db: Session, payload: UserLogin) -> TokenResponse`:
   - Fetch `User` by `email`.
   - Verify password using Argon2 (`verify_password(payload.password, user.password_hash)`).
   - If invalid -> raise HTTP 401 Unauthorized.
   - Issue JWT and return `TokenResponse`.
"""
