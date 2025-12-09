from sqlalchemy import Column, Integer, String
from app.database import Base


class User(Base):
    """User model / Model người dùng"""
    
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(255), nullable=True)
    username = Column(String(100), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
