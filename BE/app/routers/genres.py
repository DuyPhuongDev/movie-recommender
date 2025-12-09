from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.movie import Genre
from app.schemas.movie import GenreResponse

router = APIRouter(prefix="/genres", tags=["Genres / Thể loại"])


@router.get("", response_model=List[GenreResponse])
async def get_genres(db: Session = Depends(get_db)):
    """
    Get all genres / Lấy tất cả thể loại
    
    Args:
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        List[GenreResponse]: List of genres / Danh sách thể loại
    """
    genres = db.query(Genre).order_by(Genre.name).all()
    return genres
