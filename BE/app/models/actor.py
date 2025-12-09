from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Actor(Base):
    """Actor model / Model diễn viên"""
    
    __tablename__ = "actors"

    actor_id = Column(Integer, primary_key=True, index=True)
    actor_name = Column(String, nullable=True)
    gender = Column(Integer, nullable=True)
    profile_path = Column(String, nullable=True)
    
    # Relationships
    movies = relationship("MovieCast", back_populates="actor")


class MovieCast(Base):
    """Movie cast relationship / Quan hệ diễn viên phim"""
    
    __tablename__ = "movie_cast"

    movie_id = Column(Integer, ForeignKey("movies.movie_id", ondelete="CASCADE"), primary_key=True)
    actor_id = Column(Integer, ForeignKey("actors.actor_id", ondelete="CASCADE"), primary_key=True)
    character_name = Column(String, nullable=True)
    
    # Relationships
    movie = relationship("Movie", back_populates="cast")
    actor = relationship("Actor", back_populates="movies")
