from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserResponse
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/users", tags=["Users / Người dùng"])


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """
    Get current user information / Lấy thông tin người dùng hiện tại
    
    Args:
        current_user: Current authenticated user / Người dùng hiện tại đã xác thực
    
    Returns:
        UserResponse: User information / Thông tin người dùng
    """
    return current_user


@router.get("/{user_id}", response_model=UserResponse)
async def get_user_by_id(user_id: int, db: Session = Depends(get_db)):
    """
    Get user by ID / Lấy người dùng theo ID
    
    Args:
        user_id: User ID / ID người dùng
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        UserResponse: User information / Thông tin người dùng
    """
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found / Không tìm thấy người dùng"
        )
    return user
