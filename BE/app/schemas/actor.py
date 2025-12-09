from pydantic import BaseModel
from typing import Optional


class ActorResponse(BaseModel):
    """Actor response schema / Schema phản hồi diễn viên"""
    actor_id: int
    actor_name: Optional[str] = None
    gender: Optional[int] = None
    profile_path: Optional[str] = None
    
    class Config:
        from_attributes = True


class MovieCastResponse(BaseModel):
    """Movie cast response schema / Schema phản hồi diễn viên phim"""
    actor_id: int
    actor_name: Optional[str] = None
    gender: Optional[int] = None
    profile_path: Optional[str] = None
    character_name: Optional[str] = None
    
    class Config:
        from_attributes = True
