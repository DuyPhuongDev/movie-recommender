from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class TagBase(BaseModel):
    """Base tag schema / Schema cơ bản tag"""
    tag: str = Field(..., max_length=255)


class TagCreate(TagBase):
    """Schema for creating tag / Schema tạo tag"""
    movie_id: int


class TagResponse(TagBase):
    """Tag response schema / Schema phản hồi tag"""
    user_id: int
    movie_id: int
    timestamp: datetime
    
    class Config:
        from_attributes = True
