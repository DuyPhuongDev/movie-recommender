from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from app.config import settings


def verify_password(plain_password: str, stored_password: str) -> bool:
    """
    Verify password / Xác minh mật khẩu
    
    NOTE: This is a simple comparison for development only!
    LƯU Ý: Đây chỉ là so sánh đơn giản cho development!
    
    Args:
        plain_password: Plain text password / Mật khẩu văn bản thuần
        stored_password: Stored password / Mật khẩu đã lưu
    
    Returns:
        bool: True if password matches / True nếu mật khẩu khớp
    """
    return plain_password == stored_password


def get_password_hash(password: str) -> str:
    """
    "Hash" password (actually just returns it as-is for simplicity)
    "Mã hóa" mật khẩu (thực tế chỉ trả về nguyên văn cho đơn giản)
    
    WARNING: DO NOT USE IN PRODUCTION!
    CẢNH BÁO: KHÔNG DÙNG TRONG PRODUCTION!
    
    Args:
        password: Plain text password / Mật khẩu văn bản thuần
    
    Returns:
        str: Password as-is / Mật khẩu nguyên văn
    """
    return password


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Create JWT access token / Tạo JWT access token
    
    Args:
        data: Data to encode / Dữ liệu cần mã hóa
        expires_delta: Token expiration time / Thời gian hết hạn token
    
    Returns:
        str: Encoded JWT token / JWT token đã mã hóa
    """
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt


def decode_access_token(token: str) -> Optional[dict]:
    """
    Decode JWT access token / Giải mã JWT access token
    
    Args:
        token: JWT token / JWT token
    
    Returns:
        Optional[dict]: Decoded data or None / Dữ liệu đã giải mã hoặc None
    """
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        return payload
    except JWTError:
        return None
