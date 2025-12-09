from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from app.database import get_db
from app.models.tag import Tag
from app.models.movie import Movie
from app.models.user import User
from app.schemas.tag import TagCreate, TagResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/tags", tags=["Tags / Thẻ tag"])


@router.post("", response_model=TagResponse, status_code=status.HTTP_201_CREATED)
async def create_tag(
    tag: TagCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create movie tag / Tạo tag cho phim
    
    Args:
        tag: Tag data / Dữ liệu tag
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        TagResponse: Created tag / Tag đã tạo
    """
    # Check if movie exists / Kiểm tra phim có tồn tại
    movie = db.query(Movie).filter(Movie.movie_id == tag.movie_id).first()
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    # Check if tag already exists / Kiểm tra tag đã tồn tại
    existing_tag = db.query(Tag).filter(
        Tag.user_id == current_user.id,
        Tag.movie_id == tag.movie_id,
        Tag.tag == tag.tag
    ).first()
    
    if existing_tag:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Tag already exists / Tag đã tồn tại"
        )
    
    # Create new tag / Tạo tag mới
    db_tag = Tag(
        user_id=current_user.id,
        movie_id=tag.movie_id,
        tag=tag.tag,
        timestamp=datetime.now()
    )
    db.add(db_tag)
    db.commit()
    db.refresh(db_tag)
    
    return db_tag


@router.get("/me", response_model=List[TagResponse])
async def get_my_tags(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: Optional[int] = Query(100, ge=1, le=1000)
):
    """
    Get current user's tags / Lấy tag của người dùng hiện tại
    
    Args:
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
        limit: Maximum number of results / Số lượng kết quả tối đa
    
    Returns:
        List[TagResponse]: List of user's tags / Danh sách tag của người dùng
    """
    tags = db.query(Tag).filter(
        Tag.user_id == current_user.id
    ).order_by(Tag.timestamp.desc()).limit(limit).all()
    
    return tags


@router.get("/movie/{movie_id}", response_model=List[TagResponse])
async def get_movie_tags(
    movie_id: int,
    db: Session = Depends(get_db),
    limit: Optional[int] = Query(100, ge=1, le=1000)
):
    """
    Get all tags for a specific movie / Lấy tất cả tag cho một phim cụ thể
    
    Args:
        movie_id: Movie ID / ID phim
        db: Database session / Session cơ sở dữ liệu
        limit: Maximum number of results / Số lượng kết quả tối đa
    
    Returns:
        List[TagResponse]: List of movie tags / Danh sách tag của phim
    """
    movie = db.query(Movie).filter(Movie.movie_id == movie_id).first()
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    tags = db.query(Tag).filter(
        Tag.movie_id == movie_id
    ).order_by(Tag.timestamp.desc()).limit(limit).all()
    
    return tags


@router.delete("/{movie_id}/{tag}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_tag(
    movie_id: int,
    tag: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete user's tag for a movie / Xóa tag của người dùng cho một phim
    
    Args:
        movie_id: Movie ID / ID phim
        tag: Tag text / Nội dung tag
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
        db: Database session / Session cơ sở dữ liệu
    """
    db_tag = db.query(Tag).filter(
        Tag.user_id == current_user.id,
        Tag.movie_id == movie_id,
        Tag.tag == tag
    ).first()
    
    if not db_tag:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tag not found / Không tìm thấy tag"
        )
    
    db.delete(db_tag)
    db.commit()
