from pydantic import BaseModel
from typing import Optional


class CrewMemberResponse(BaseModel):
    """Crew member response schema / Schema phản hồi thành viên đoàn phim"""
    crew_id: int
    crew_name: Optional[str] = None
    gender: Optional[int] = None
    profile_path: Optional[str] = None
    
    class Config:
        from_attributes = True


class MovieCrewResponse(BaseModel):
    """Movie crew response schema / Schema phản hồi đoàn làm phim"""
    crew_id: int
    crew_name: Optional[str] = None
    gender: Optional[int] = None
    profile_path: Optional[str] = None
    department: Optional[str] = None
    job: Optional[str] = None
    
    class Config:
        from_attributes = True
