from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class CrewMember(Base):
    """Crew member model / Model thành viên đoàn phim"""
    
    __tablename__ = "crew_members"

    crew_id = Column(Integer, primary_key=True, index=True)
    crew_name = Column(String, nullable=True)
    gender = Column(Integer, nullable=True)
    profile_path = Column(String, nullable=True)
    
    # Relationships
    movies = relationship("MovieCrew", back_populates="crew")


class MovieCrew(Base):
    """Movie crew relationship / Quan hệ đoàn làm phim"""
    
    __tablename__ = "movie_crew"

    movie_id = Column(Integer, ForeignKey("movies.movie_id", ondelete="CASCADE"), primary_key=True)
    crew_id = Column(Integer, ForeignKey("crew_members.crew_id", ondelete="CASCADE"), primary_key=True)
    department = Column(String, nullable=True)
    job = Column(String, nullable=True)
    
    # Relationships
    movie = relationship("Movie", back_populates="crew")
    crew = relationship("CrewMember", back_populates="movies")
