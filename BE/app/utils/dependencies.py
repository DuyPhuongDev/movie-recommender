from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.utils.security import decode_access_token
from app.schemas.user import TokenData

# Security scheme / Sơ đồ bảo mật
security = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    """
    Get current authenticated user / Lấy người dùng hiện tại đã xác thực
    
    Args:
        credentials: HTTP Bearer credentials / Thông tin xác thực HTTP Bearer
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        User: Current user / Người dùng hiện tại
    
    Raises:
        HTTPException: If authentication fails / Nếu xác thực thất bại
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials / Không thể xác thực thông tin đăng nhập",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    token = credentials.credentials
    payload = decode_access_token(token)
    
    if payload is None:
        raise credentials_exception
    
    user_id: int = payload.get("sub")
    if user_id is None:
        raise credentials_exception
    
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise credentials_exception
    
    return user


async def get_optional_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User | None:
    """
    Get optional authenticated user (doesn't raise error if not authenticated)
    Lấy người dùng đã xác thực (không báo lỗi nếu chưa xác thực)
    
    Args:
        credentials: HTTP Bearer credentials / Thông tin xác thực HTTP Bearer
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        User | None: Current user or None / Người dùng hiện tại hoặc None
    """
    try:
        return await get_current_user(credentials, db)
    except:
        return None
