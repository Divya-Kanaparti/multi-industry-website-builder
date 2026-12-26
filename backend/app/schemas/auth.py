
from datetime import datetime

from pydantic import BaseModel, EmailStr, Field, ConfigDict


# User registration request
class UserRegister(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=6)


# User login request
class UserLogin(BaseModel):
    email: EmailStr
    password: str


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
