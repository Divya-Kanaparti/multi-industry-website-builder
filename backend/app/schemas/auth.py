"""
Authentication Pydantic Schemas (app/schemas/auth.py)
Owner: Member 3 (Backend & APIs)

TODO: Define Pydantic v2 schemas:
1. `UserRegister(BaseModel)`: `name` (min_length=2), `email: EmailStr`, `password` (min_length=6).
2. `UserLogin(BaseModel)`: `email: EmailStr`, `password: str`.
3. `UserOut(BaseModel)`: `id: int`, `name: str`, `email: EmailStr`, `created_at: datetime` (`from_attributes=True`).
4. `TokenResponse(BaseModel)`: `access_token: str`, `token_type: str = "bearer"`, `user: UserOut`.
"""
