from pydantic import BaseModel, Field
from typing import Optional


class UserBase(BaseModel):
    """Base user schema / Schema cơ bản người dùng"""
    username: str = Field(..., min_length=3, max_length=100)
    name: Optional[str] = Field(None, max_length=255)


class UserCreate(UserBase):
    """Schema for creating user / Schema tạo người dùng"""
    password: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    """Schema for user login / Schema đăng nhập"""
    username: str
    password: str


class UserResponse(UserBase):
    """Schema for user response / Schema phản hồi người dùng"""
    id: int
    
    class Config:
        from_attributes = True


class Token(BaseModel):
    """Schema for token response / Schema phản hồi token"""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class TokenData(BaseModel):
    """Schema for token data / Schema dữ liệu token"""
    user_id: Optional[int] = None
