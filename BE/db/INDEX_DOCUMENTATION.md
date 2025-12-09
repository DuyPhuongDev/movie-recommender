# Database Indexing Strategy / Chiến lược Đánh index Database

## Tổng quan / Overview

File này mô tả các index được thêm vào database để tối ưu hóa hiệu suất query.
This file describes the indexes added to the database to optimize query performance.

## Các Index chính / Main Indexes

### 1. Movies Table

#### `idx_movies_title`

- **Type**: B-tree
- **Purpose**: Tìm kiếm phim theo tên chính xác / Exact title searches
- **Used in**: GET /api/movies (search parameter)

#### `idx_movies_title_pattern`

- **Type**: GIN (Generalized Inverted Index) with trigram
- **Purpose**: Tìm kiếm mờ (fuzzy search) cho title / Fuzzy search for titles
- **Used in**: GET /api/movies (ILIKE queries)
- **Requires**: pg_trgm extension

---

### 2. Users Table

#### `idx_users_username` (UNIQUE)

- **Type**: B-tree
- **Purpose**: Tìm kiếm nhanh khi đăng nhập / Fast login lookups
- **Used in**: POST /api/auth/login, POST /api/auth/register

---

### 3. Movies Metadata Table

#### `idx_movies_metadata_title` & `idx_movies_metadata_original_title`

- **Type**: B-tree
- **Purpose**: Tìm kiếm theo tên phim / Search by movie title
- **Used in**: GET /api/movies (search parameter)

#### `idx_movies_metadata_title_pattern` & `idx_movies_metadata_original_title_pattern`

- **Type**: GIN with trigram
- **Purpose**: Tìm kiếm mờ / Fuzzy search
- **Used in**: GET /api/movies (ILIKE queries)
- **Requires**: pg_trgm extension

#### `idx_movies_metadata_popularity`

- **Type**: B-tree (DESC)
- **Purpose**: Sắp xếp theo độ phổ biến / Sort by popularity
- **Used in**: GET /api/movies?sort_by=popularity

#### `idx_movies_metadata_vote_average`

- **Type**: B-tree (DESC)
- **Purpose**: Sắp xếp theo điểm đánh giá / Sort by rating
- **Used in**: GET /api/movies?sort_by=vote_average

#### `idx_movies_metadata_release_date`

- **Type**: B-tree (DESC)
- **Purpose**: Sắp xếp theo ngày phát hành / Sort by release date
- **Used in**: GET /api/movies?sort_by=release_date

#### `idx_movies_metadata_popularity_vote`

- **Type**: B-tree (Composite)
- **Purpose**: Sắp xếp kết hợp / Combined sorting
- **Benefit**: Giảm số lượng index scan khi sort theo nhiều column

---

### 4. Movie Genres Table

#### `idx_movie_genres_genre_id`

- **Type**: B-tree
- **Purpose**: Lọc phim theo thể loại / Filter movies by genre
- **Used in**: GET /api/movies?genre_id=X

#### `idx_movie_genres_movie_id`

- **Type**: B-tree
- **Purpose**: Lấy thể loại của một phim / Get genres for a movie
- **Used in**: GET /api/movies/{movie_id}

---

### 5. Movie Cast & Crew Tables

#### `idx_movie_cast_movie_id` & `idx_movie_crew_movie_id`

- **Type**: B-tree
- **Purpose**: Lấy diễn viên/crew của một phim / Get cast/crew for a movie
- **Used in**: GET /api/movies/{movie_id}/cast, GET /api/movies/{movie_id}/crew

#### `idx_movie_cast_actor_id` & `idx_movie_crew_crew_id`

- **Type**: B-tree
- **Purpose**: Tìm phim của một diễn viên/crew / Find movies by actor/crew
- **Used in**: Future actor/crew detail endpoints

#### `idx_movie_crew_job` & `idx_movie_crew_department`

- **Type**: B-tree
- **Purpose**: Lọc crew theo vai trò / Filter crew by role
- **Used in**: Advanced filtering features

---

### 6. Actors & Crew Members Tables

#### `idx_actors_name` & `idx_crew_members_name`

- **Type**: B-tree
- **Purpose**: Tìm kiếm chính xác theo tên / Exact name search
- **Used in**: Search endpoints

#### `idx_actors_name_pattern` & `idx_crew_members_name_pattern`

- **Type**: GIN with trigram
- **Purpose**: Tìm kiếm mờ theo tên / Fuzzy name search
- **Requires**: pg_trgm extension

---

### 7. Ratings Table

#### `idx_ratings_movie_id`

- **Type**: B-tree
- **Purpose**: Lấy tất cả ratings của một phim / Get all ratings for a movie
- **Used in**: GET /api/ratings/movie/{movie_id}

#### `idx_ratings_user_id`

- **Type**: B-tree
- **Purpose**: Lấy tất cả ratings của một user / Get all ratings by a user
- **Used in**: GET /api/ratings/me

#### `idx_ratings_timestamp`

- **Type**: B-tree (DESC)
- **Purpose**: Sắp xếp ratings theo thời gian / Sort ratings by time
- **Used in**: GET /api/ratings/me

#### `idx_ratings_movie_rating`

- **Type**: B-tree (Composite)
- **Purpose**: Tính toán thống kê rating nhanh / Fast rating statistics
- **Used in**: GET /api/ratings/movie/{movie_id} (AVG, COUNT queries)

---

### 8. Tags Table

#### `idx_tags_user_id`

- **Type**: B-tree
- **Purpose**: Lấy tags của một user / Get user's tags
- **Used in**: GET /api/tags/me

#### `idx_tags_movie_id`

- **Type**: B-tree
- **Purpose**: Lấy tags của một phim / Get movie's tags
- **Used in**: GET /api/tags/movie/{movie_id}

#### `idx_tags_timestamp`

- **Type**: B-tree (DESC)
- **Purpose**: Sắp xếp tags theo thời gian / Sort tags by time
- **Used in**: All tag listing endpoints

#### `idx_tags_user_timestamp` & `idx_tags_movie_timestamp`

- **Type**: B-tree (Composite)
- **Purpose**: Tối ưu query kết hợp filter và sort / Optimize combined filter+sort
- **Used in**: GET /api/tags/me, GET /api/tags/movie/{movie_id}

---

## Cách sử dụng / How to Use

### Áp dụng indexes / Apply indexes

```bash
# Import toàn bộ file SQL / Import entire SQL file
psql -U your_username -d movie_db -f db/movies.sql

# Hoặc chỉ chạy phần indexes / Or just run the indexes part
psql -U your_username -d movie_db -c "$(tail -n +209 db/movies.sql)"
```

### Bật pg_trgm extension (cho fuzzy search)

```sql
-- Chạy lệnh này với superuser / Run this as superuser
CREATE EXTENSION IF NOT EXISTS pg_trgm;
```

Sau khi bật extension, bỏ comment các index có `_pattern`:
After enabling extension, uncomment indexes with `_pattern`:

- `idx_movies_title_pattern`
- `idx_movies_metadata_title_pattern`
- `idx_movies_metadata_original_title_pattern`
- `idx_actors_name_pattern`
- `idx_crew_members_name_pattern`

---

## Kiểm tra hiệu suất / Performance Testing

### Xem query plan

```sql
-- Xem PostgreSQL sử dụng index nào
EXPLAIN ANALYZE
SELECT * FROM movies_metadata
WHERE title ILIKE '%avengers%'
ORDER BY popularity DESC
LIMIT 20;
```

### Kiểm tra kích thước index

```sql
-- Xem kích thước của các index
SELECT
    schemaname,
    tablename,
    indexname,
    pg_size_pretty(pg_relation_size(indexrelid)) as size
FROM pg_stat_user_indexes
ORDER BY pg_relation_size(indexrelid) DESC;
```

### Kiểm tra index usage

```sql
-- Xem index nào được sử dụng nhiều nhất
SELECT
    schemaname,
    tablename,
    indexname,
    idx_scan,
    idx_tup_read,
    idx_tup_fetch
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

---

## Lưu ý quan trọng / Important Notes

### Trade-offs

**Ưu điểm / Advantages:**

- ⚡ Query nhanh hơn nhiều (có thể 10-100x với large dataset)
- 📊 Aggregation queries (COUNT, AVG) nhanh hơn
- 🔍 Search và filter hiệu quả hơn

**Nhược điểm / Disadvantages:**

- 💾 Tốn thêm dung lượng disk (khoảng 20-30% của data size)
- 📝 INSERT/UPDATE/DELETE chậm hơn một chút
- 🔧 Cần maintain (VACUUM, REINDEX định kỳ)

### Best Practices

1. **ANALYZE thường xuyên** / Run ANALYZE regularly

   ```sql
   ANALYZE movies_metadata;
   ```

2. **Monitor index usage** / Theo dõi việc sử dụng index

   - Xóa các index không được dùng
   - Remove unused indexes

3. **VACUUM định kỳ** / Regular VACUUM

   ```sql
   VACUUM ANALYZE;
   ```

4. **Reindex khi cần** / Reindex when needed
   ```sql
   REINDEX INDEX CONCURRENTLY idx_movies_metadata_title;
   ```

---

## Performance Expectations / Kỳ vọng hiệu suất

### Không có index / Without indexes:

- Search query: 500-2000ms (với 100k+ movies)
- Sort query: 300-1000ms
- Filter + Sort: 800-3000ms

### Có index / With indexes:

- Search query: 5-50ms ⚡
- Sort query: 5-30ms ⚡
- Filter + Sort: 10-80ms ⚡

**Improvement: 10-50x faster!** 🚀

---

## Troubleshooting

### Index không được sử dụng / Index not being used

```sql
-- Force PostgreSQL to use index
SET enable_seqscan = OFF;

-- Hoặc tăng work_mem / Or increase work_mem
SET work_mem = '256MB';
```

### Index quá lớn / Index too large

- Xem xét xóa các GIN index nếu không cần fuzzy search
- Consider removing GIN indexes if fuzzy search not needed
- Chỉ giữ các index thực sự cần thiết
- Only keep essential indexes

### Query vẫn chậm / Query still slow

1. Check query plan: `EXPLAIN ANALYZE`
2. Ensure statistics up to date: `ANALYZE`
3. Consider adding composite indexes
4. Check PostgreSQL configuration (shared_buffers, effective_cache_size)

---

## Tham khảo / References

- [PostgreSQL Indexes Documentation](https://www.postgresql.org/docs/current/indexes.html)
- [pg_trgm Extension](https://www.postgresql.org/docs/current/pgtrgm.html)
- [Index Types in PostgreSQL](https://www.postgresql.org/docs/current/indexes-types.html)
