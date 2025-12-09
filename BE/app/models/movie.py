from sqlalchemy import Column, Integer, String, Float, Boolean, Date, Text, ForeignKey
from sqlalchemy.orm import relationship, foreign
from app.database import Base


class Movie(Base):
    """Movie model / Model phim"""
    
    __tablename__ = "movies"

    movie_id = Column(Integer, primary_key=True, index=True)
    imdb_id = Column(Integer, unique=True, nullable=False)
    tmdb_id = Column(Integer, unique=True, nullable=False)
    title = Column(String, nullable=True)
    
    # Relationships
    movie_metadata = relationship(
        "MovieMetadata", 
        back_populates="movie", 
        uselist=False,
        primaryjoin="Movie.tmdb_id==foreign(MovieMetadata.id)"
    )
    genres = relationship("MovieGenre", back_populates="movie")
    cast = relationship("MovieCast", back_populates="movie")
    crew = relationship("MovieCrew", back_populates="movie")
    ratings = relationship("Rating", back_populates="movie")
    tags = relationship("Tag", back_populates="movie")


class MovieMetadata(Base):
    """Movie metadata model / Model metadata phim"""
    
    __tablename__ = "movies_metadata"

    id = Column(Integer, primary_key=True, autoincrement=True)
    imdb_id = Column(String, nullable=True)
    adult = Column(Boolean, nullable=True)
    genres = Column(Text, nullable=True)
    original_language = Column(String(50), nullable=True)
    original_title = Column(String, nullable=True)
    overview = Column(Text, nullable=True)
    popularity = Column(Float, nullable=True)
    poster_path = Column(String, nullable=True)
    production_companies = Column(Text, nullable=True)
    production_countries = Column(Text, nullable=True)
    runtime = Column(Float, nullable=True)
    spoken_languages = Column(Text, nullable=True)
    tagline = Column(Text, nullable=True)
    title = Column(String, nullable=True)
    vote_average = Column(Float, nullable=True)
    vote_count = Column(Float, nullable=True)
    release_date = Column(Date, nullable=True)
    
    # Relationship
    movie = relationship(
        "Movie", 
        back_populates="movie_metadata",
        primaryjoin="foreign(MovieMetadata.id)==Movie.tmdb_id",
        uselist=False
    )


class Genre(Base):
    """Genre model / Model thể loại"""
    
    __tablename__ = "genres"

    genre_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=True)
    
    # Relationships
    movies = relationship("MovieGenre", back_populates="genre")


class MovieGenre(Base):
    """Movie-Genre relationship / Quan hệ Phim-Thể loại"""
    
    __tablename__ = "movie_genres"

    movie_id = Column(Integer, ForeignKey("movies.movie_id", ondelete="CASCADE"), primary_key=True)
    genre_id = Column(Integer, ForeignKey("genres.genre_id", ondelete="CASCADE"), primary_key=True)
    
    # Relationships
    movie = relationship("Movie", back_populates="genres")
    genre = relationship("Genre", back_populates="movies")
