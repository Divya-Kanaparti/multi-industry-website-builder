"""
Authentication Router (app/routers/auth.py)
Owner: Member 3 (Backend & APIs)

Routes (prefix `/api/auth`):
- `POST /api/auth/register` (Public)    -> register user with Argon2 hash & return JWT
- `POST /api/auth/login`    (Public)    -> verify Argon2 hash & return JWT
- `GET  /api/auth/me`       (Protected) -> return current authenticated user (`Depends(get_current_user)`)

TODO: Wire `APIRouter(prefix="/api/auth", tags=["Auth"])` to `auth_service`.
"""
