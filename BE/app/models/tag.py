from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.database import Base


class Tag(Base):
    """Tag model / Model thẻ tag"""
    
    __tablename__ = "tags"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    movie_id = Column(Integer, ForeignKey("movies.movie_id"), primary_key=True)
    tag = Column(String(255), primary_key=True, nullable=False)
    timestamp = Column(DateTime(timezone=True), nullable=False)
    
    # Relationships
    user = relationship("User")
    movie = relationship("Movie", back_populates="tags")
