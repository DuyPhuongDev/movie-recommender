from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_, func
from typing import Optional, List
from app.database import get_db
from app.models.movie import Movie, MovieMetadata, Genre, MovieGenre
from app.models.actor import Actor, MovieCast
from app.models.crew import CrewMember, MovieCrew
from app.schemas.movie import MovieDetailResponse, MovieListResponse, GenreResponse
from app.schemas.actor import MovieCastResponse
from app.schemas.crew import MovieCrewResponse

router = APIRouter(prefix="/movies", tags=["Movies / Phim"])


@router.get("", response_model=MovieListResponse)
async def get_movies(
    page: int = Query(1, ge=1, description="Page number / Số trang"),
    page_size: int = Query(20, ge=1, le=100, description="Items per page / Số items mỗi trang"),
    search: Optional[str] = Query(None, description="Search by title / Tìm kiếm theo tên"),
    genre_id: Optional[int] = Query(None, description="Filter by genre / Lọc theo thể loại"),
    sort_by: Optional[str] = Query("popularity", description="Sort by: popularity, vote_average, release_date / Sắp xếp theo"),
    db: Session = Depends(get_db)
):
    """
    Get list of movies with pagination and filters
    Lấy danh sách phim với phân trang và bộ lọc
    
    Args:
        page: Page number / Số trang
        page_size: Items per page / Số items mỗi trang
        search: Search query / Truy vấn tìm kiếm
        genre_id: Genre filter / Bộ lọc thể loại
        sort_by: Sort field / Trường sắp xếp
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        MovieListResponse: Paginated movie list / Danh sách phim phân trang
    """
    query = db.query(Movie).join(MovieMetadata, Movie.tmdb_id == MovieMetadata.id)
    
    # Apply search filter / Áp dụng bộ lọc tìm kiếm
    if search:
        query = query.filter(
            or_(
                Movie.title.ilike(f"%{search}%"),
                MovieMetadata.title.ilike(f"%{search}%"),
                MovieMetadata.original_title.ilike(f"%{search}%")
            )
        )
    
    # Apply genre filter / Áp dụng bộ lọc thể loại
    if genre_id:
        query = query.join(MovieGenre).filter(MovieGenre.genre_id == genre_id)
    
    # Apply sorting / Áp dụng sắp xếp
    if sort_by == "popularity":
        query = query.order_by(MovieMetadata.popularity.desc())
    elif sort_by == "vote_average":
        query = query.order_by(MovieMetadata.vote_average.desc())
    elif sort_by == "release_date":
        query = query.order_by(MovieMetadata.release_date.desc())
    
    # Get total count / Lấy tổng số
    total = query.count()
    
    # Apply pagination / Áp dụng phân trang
    offset = (page - 1) * page_size
    movies = query.options(
        joinedload(Movie.movie_metadata),
        joinedload(Movie.genres).joinedload(MovieGenre.genre)
    ).offset(offset).limit(page_size).all()
    
    # Transform data / Chuyển đổi dữ liệu
    movie_responses = []
    for movie in movies:
        genres = [GenreResponse.model_validate(mg.genre) for mg in movie.genres]
        movie_detail = MovieDetailResponse(
            movie_id=movie.movie_id,
            imdb_id=movie.imdb_id,
            tmdb_id=movie.tmdb_id,
            title=movie.title,
            metadata=movie.movie_metadata,
            genres=genres
        )
        movie_responses.append(movie_detail)
    
    return MovieListResponse(
        total=total,
        page=page,
        page_size=page_size,
        movies=movie_responses
    )


@router.get("/{movie_id}", response_model=MovieDetailResponse)
async def get_movie_detail(movie_id: int, db: Session = Depends(get_db)):
    """
    Get detailed movie information / Lấy thông tin chi tiết phim
    
    Args:
        movie_id: Movie ID / ID phim
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        MovieDetailResponse: Movie details / Chi tiết phim
    """
    movie = db.query(Movie).options(
        joinedload(Movie.movie_metadata),
        joinedload(Movie.genres).joinedload(MovieGenre.genre)
    ).filter(Movie.movie_id == movie_id).first()
    
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    genres = [GenreResponse.model_validate(mg.genre) for mg in movie.genres]
    
    return MovieDetailResponse(
        movie_id=movie.movie_id,
        imdb_id=movie.imdb_id,
        tmdb_id=movie.tmdb_id,
        title=movie.title,
        metadata=movie.movie_metadata,
        genres=genres
    )


@router.get("/{movie_id}/cast", response_model=List[MovieCastResponse])
async def get_movie_cast(movie_id: int, db: Session = Depends(get_db)):
    """
    Get movie cast / Lấy diễn viên phim
    
    Args:
        movie_id: Movie ID / ID phim
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        List[MovieCastResponse]: List of cast members / Danh sách diễn viên
    """
    movie = db.query(Movie).filter(Movie.movie_id == movie_id).first()
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    cast = db.query(MovieCast, Actor).join(Actor).filter(
        MovieCast.movie_id == movie_id
    ).all()
    
    return [
        MovieCastResponse(
            actor_id=actor.actor_id,
            actor_name=actor.actor_name,
            gender=actor.gender,
            profile_path=actor.profile_path,
            character_name=movie_cast.character_name
        )
        for movie_cast, actor in cast
    ]


@router.get("/{movie_id}/crew", response_model=List[MovieCrewResponse])
async def get_movie_crew(movie_id: int, db: Session = Depends(get_db)):
    """
    Get movie crew / Lấy đoàn làm phim
    
    Args:
        movie_id: Movie ID / ID phim
        db: Database session / Session cơ sở dữ liệu
    
    Returns:
        List[MovieCrewResponse]: List of crew members / Danh sách đoàn làm phim
    """
    movie = db.query(Movie).filter(Movie.movie_id == movie_id).first()
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found / Không tìm thấy phim"
        )
    
    crew = db.query(MovieCrew, CrewMember).join(CrewMember).filter(
        MovieCrew.movie_id == movie_id
    ).all()
    
    return [
        MovieCrewResponse(
            crew_id=crew_member.crew_id,
            crew_name=crew_member.crew_name,
            gender=crew_member.gender,
            profile_path=crew_member.profile_path,
            department=movie_crew.department,
            job=movie_crew.job
        )
        for movie_crew, crew_member in crew
    ]
