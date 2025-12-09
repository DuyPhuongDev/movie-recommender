from pydantic import BaseModel
from typing import Optional, List
from datetime import date


class GenreResponse(BaseModel):
    """Genre response schema / Schema phản hồi thể loại"""
    genre_id: int
    name: Optional[str] = None
    
    class Config:
        from_attributes = True


class MovieMetadataResponse(BaseModel):
    """Movie metadata response schema / Schema phản hồi metadata phim"""
    id: int
    imdb_id: Optional[str] = None
    adult: Optional[bool] = None
    genres: Optional[str] = None
    original_language: Optional[str] = None
    original_title: Optional[str] = None
    overview: Optional[str] = None
    popularity: Optional[float] = None
    poster_path: Optional[str] = None
    production_companies: Optional[str] = None
    production_countries: Optional[str] = None
    runtime: Optional[float] = None
    spoken_languages: Optional[str] = None
    tagline: Optional[str] = None
    title: Optional[str] = None
    vote_average: Optional[float] = None
    vote_count: Optional[float] = None
    release_date: Optional[date] = None
    
    class Config:
        from_attributes = True


class MovieResponse(BaseModel):
    """Movie response schema / Schema phản hồi phim"""
    movie_id: int
    imdb_id: int
    tmdb_id: int
    title: Optional[str] = None
    
    class Config:
        from_attributes = True


class MovieDetailResponse(MovieResponse):
    """Detailed movie response schema / Schema phản hồi chi tiết phim"""
    metadata: Optional[MovieMetadataResponse] = None
    genres: Optional[List[GenreResponse]] = None
    
    class Config:
        from_attributes = True


class MovieListResponse(BaseModel):
    """Movie list response schema / Schema phản hồi danh sách phim"""
    total: int
    page: int
    page_size: int
    movies: List[MovieDetailResponse]


class MovieCreate(BaseModel):
    """Schema for creating movie / Schema tạo phim"""
    movie_id: int
    imdb_id: int
    tmdb_id: int
    title: Optional[str] = None
