from pydantic import BaseModel, Field
from typing import Optional


class RatingBase(BaseModel):
    """Base rating schema / Schema cơ bản đánh giá"""
    rating: float = Field(..., ge=0, le=5, description="Rating between 0 and 5")


class RatingCreate(RatingBase):
    """Schema for creating rating / Schema tạo đánh giá"""
    movie_id: int


class RatingUpdate(RatingBase):
    """Schema for updating rating / Schema cập nhật đánh giá"""
    pass


class RatingResponse(RatingBase):
    """Rating response schema / Schema phản hồi đánh giá"""
    user_id: int
    movie_id: int
    timestamp: Optional[int] = None
    
    class Config:
        from_attributes = True
