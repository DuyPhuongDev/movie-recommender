from sqlalchemy import Column, Integer, Float, BigInteger, ForeignKey, Index
from sqlalchemy.orm import relationship
from app.database import Base


class Rating(Base):
    """Rating model / Model đánh giá"""
    
    __tablename__ = "ratings"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    movie_id = Column(Integer, ForeignKey("movies.movie_id"), primary_key=True)
    rating = Column(Float, nullable=True)
    timestamp = Column(BigInteger, nullable=True)
    
    # Relationships
    user = relationship("User")
    movie = relationship("Movie", back_populates="ratings")
    
    __table_args__ = (
        Index('ratings_user_id_movie_id_idx', 'user_id', 'movie_id', unique=True),
    )
