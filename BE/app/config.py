from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings / Cấu hình ứng dụng"""
    
    # Database
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5433/movies_db"
    
    # Security
    SECRET_KEY: str = "your-secret-key-change-this-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # CORS
    BACKEND_CORS_ORIGINS: list = ["http://localhost:3000", "http://localhost:5173"]
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
