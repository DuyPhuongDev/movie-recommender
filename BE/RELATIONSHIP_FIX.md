# Movie-MovieMetadata Relationship Fix

## Problem / Vấn đề

Database có một cấu trúc foreign key đặc biệt:

```sql
CONSTRAINT movies_metadata_movies_fk
FOREIGN KEY (id) REFERENCES public.movies(tmdb_id)
```

Nghĩa là `movies_metadata.id` (vừa là primary key) cũng là foreign key tới `movies.tmdb_id`.

SQLAlchemy không thể tự động phát hiện quan hệ này và báo lỗi:

- "Can't find any foreign key relationships"
- "both of the same direction ONETOMANY"

## Solution / Giải pháp

Sử dụng `foreign()` function và `primaryjoin` rõ ràng:

### Movie Model

```python
from sqlalchemy.orm import relationship, foreign

class Movie(Base):
    movie_metadata = relationship(
        "MovieMetadata",
        back_populates="movie",
        uselist=False,  # One-to-one relationship
        primaryjoin="Movie.tmdb_id==foreign(MovieMetadata.id)"
    )
```

### MovieMetadata Model

```python
class MovieMetadata(Base):
    movie = relationship(
        "Movie",
        back_populates="movie_metadata",
        primaryjoin="foreign(MovieMetadata.id)==Movie.tmdb_id",
        uselist=False  # One-to-one relationship
    )
```

## Key Points / Điểm chính

1. **`foreign()` function**: Đánh dấu column nào là foreign key
2. **`primaryjoin`**: Chỉ định điều kiện join rõ ràng
3. **`uselist=False`**: Đảm bảo one-to-one relationship (không phải list)
4. **Consistent on both sides**: Cả hai bên đều có cấu hình tương thích

## Why This Works / Tại sao hoạt động

- `foreign(MovieMetadata.id)` báo cho SQLAlchemy biết `MovieMetadata.id` là foreign key
- `primaryjoin` chỉ định cách join: `Movie.tmdb_id == MovieMetadata.id`
- `uselist=False` đảm bảo kết quả là single object (không phải list)
- Cả hai bên đều nhất quán về relationship direction

## Testing / Kiểm tra

```python
# Test relationship works
from app.models import Movie, MovieMetadata

# Query should work without errors
movie = db.query(Movie).first()
metadata = movie.movie_metadata  # Should return single MovieMetadata object
print(f"Movie: {movie.title}, Popularity: {metadata.popularity}")
```

## Alternative: Simplify Database Schema / Thay thế: Đơn giản hóa schema

Nếu có thể thay đổi database, xem xét cấu trúc đơn giản hơn:

```sql
-- Option 1: Separate foreign key column
ALTER TABLE movies_metadata
ADD COLUMN movie_tmdb_id INTEGER REFERENCES movies(tmdb_id);

-- Option 2: Use movie_id as foreign key
ALTER TABLE movies_metadata
ADD COLUMN movie_id INTEGER REFERENCES movies(movie_id);
```

Nhưng với schema hiện tại, giải pháp trên đã hoạt động tốt! ✅
