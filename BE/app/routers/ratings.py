from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import datetime
from app.database import get_db
from app.models.rating import Rating
from app.models.movie import Movie
from app.models.user import User
from app.schemas.rating import RatingCreate, RatingResponse, RatingUpdate
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/ratings", tags=["Ratings / Đánh giá"])


@router.post("", response_model=RatingResponse, status_code=status.HTTP_201_CREATED)
async def create_rating(
    rating: RatingCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create or update movie rating / Tạo hoặc cập nhật đánh giá phim
    
    Args:
        rating: Rating data / Dữ liệu đánh giá
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        RatingResponse: Created/updated rating / Đánh giá đã tạo/cập nhật
    """
    # Check if movie exists / Kiểm tra phim có tồn tại
    movie = db.query(Movie).filter(Movie.movie_id == rating.movie_id).first()
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    # Check if rating already exists / Kiểm tra đánh giá đã tồn tại
    existing_rating = db.query(Rating).filter(
        Rating.user_id == current_user.id,
        Rating.movie_id == rating.movie_id
    ).first()
    
    timestamp = int(datetime.now().timestamp())
    
    if existing_rating:
        # Update existing rating / Cập nhật đánh giá hiện có
        existing_rating.rating = rating.rating
        existing_rating.timestamp = timestamp
        db.commit()
        db.refresh(existing_rating)
        return existing_rating
    else:
        # Create new rating / Tạo đánh giá mới
        db_rating = Rating(
            user_id=current_user.id,
            movie_id=rating.movie_id,
            rating=rating.rating,
            timestamp=timestamp
        )
        db.add(db_rating)
        db.commit()
        db.refresh(db_rating)
        return db_rating


@router.get("/me", response_model=List[RatingResponse])
async def get_my_ratings(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: Optional[int] = Query(100, ge=1, le=1000)
):
    """
    Get current user's ratings / Lấy đánh giá của người dùng hiện tại
    
    Args:
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
        limit: Maximum number of results / Số lượng kết quả tối đa
    
    Returns:
        List[RatingResponse]: List of user's ratings / Danh sách đánh giá của người dùng
    """
    ratings = db.query(Rating).filter(
        Rating.user_id == current_user.id
    ).order_by(Rating.timestamp.desc()).limit(limit).all()
    
    return ratings


@router.get("/movie/{movie_id}", response_model=dict)
async def get_movie_rating_stats(movie_id: int, db: Session = Depends(get_db)):
    """
    Get movie rating statistics / Lấy thống kê đánh giá phim
    
    Args:
        movie_id: Movie ID / ID phim
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        dict: Rating statistics / Thống kê đánh giá
    """
    movie = db.query(Movie).filter(Movie.movie_id == movie_id).first()
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    stats = db.query(
        func.avg(Rating.rating).label("average"),
        func.count(Rating.rating).label("count")
    ).filter(Rating.movie_id == movie_id).first()
    
    return {
        "movie_id": movie_id,
        "average_rating": float(stats.average) if stats.average else 0,
        "rating_count": stats.count
    }


@router.get("/movie/{movie_id}/me", response_model=RatingResponse | None)
async def get_my_movie_rating(
    movie_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get current user's rating for a specific movie
    Lấy đánh giá của người dùng hiện tại cho một phim cụ thể
    
    Args:
        movie_id: Movie ID / ID phim
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        RatingResponse | None: User's rating or None / Đánh giá của người dùng hoặc None
    """
    rating = db.query(Rating).filter(
        Rating.user_id == current_user.id,
        Rating.movie_id == movie_id
    ).first()
    
    return rating


@router.delete("/movie/{movie_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_rating(
    movie_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete user's rating for a movie / Xóa đánh giá của người dùng cho một phim
    
    Args:
        movie_id: Movie ID / ID phim
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
    """
    rating = db.query(Rating).filter(
        Rating.user_id == current_user.id,
        Rating.movie_id == movie_id
    ).first()
    
    if not rating:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Rating not found / Không tìm thấy đánh giá"
        )
    
    db.delete(rating)
    db.commit()
