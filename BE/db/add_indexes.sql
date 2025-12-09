-- ============================================================================
-- ADD INDEXES TO EXISTING DATABASE / THÊM INDEX VÀO DATABASE HIỆN CÓ
-- ============================================================================
-- Run this script to add performance indexes to your existing database
-- Chạy script này để thêm các index tối ưu hóa vào database hiện có
--
-- Usage / Cách dùng:
-- psql -U your_username -d movie_db -f db/add_indexes.sql
-- ============================================================================

\echo 'Starting index creation / Bắt đầu tạo index...'
\echo ''

-- ============================================================================
-- MOVIES TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for movies table / Tạo index cho bảng movies...'

DROP INDEX IF EXISTS idx_movies_title;
CREATE INDEX idx_movies_title ON public.movies USING btree (title);

-- Uncomment if pg_trgm extension is enabled / Bỏ comment nếu đã bật pg_trgm
-- DROP INDEX IF EXISTS idx_movies_title_pattern;
-- CREATE INDEX idx_movies_title_pattern ON public.movies USING gin (title gin_trgm_ops);

\echo 'Movies table indexes created ✓'
\echo ''

-- ============================================================================
-- USERS TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for users table / Tạo index cho bảng users...'

DROP INDEX IF EXISTS idx_users_username;
CREATE UNIQUE INDEX idx_users_username ON public.users USING btree (username);

\echo 'Users table indexes created ✓'
\echo ''

-- ============================================================================
-- MOVIES METADATA TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for movies_metadata table / Tạo index cho bảng movies_metadata...'

DROP INDEX IF EXISTS idx_movies_metadata_title;
CREATE INDEX idx_movies_metadata_title ON public.movies_metadata USING btree (title);

DROP INDEX IF EXISTS idx_movies_metadata_original_title;
CREATE INDEX idx_movies_metadata_original_title ON public.movies_metadata USING btree (original_title);

-- Uncomment if pg_trgm extension is enabled / Bỏ comment nếu đã bật pg_trgm
-- DROP INDEX IF EXISTS idx_movies_metadata_title_pattern;
-- CREATE INDEX idx_movies_metadata_title_pattern ON public.movies_metadata USING gin (title gin_trgm_ops);
-- DROP INDEX IF EXISTS idx_movies_metadata_original_title_pattern;
-- CREATE INDEX idx_movies_metadata_original_title_pattern ON public.movies_metadata USING gin (original_title gin_trgm_ops);

DROP INDEX IF EXISTS idx_movies_metadata_popularity;
CREATE INDEX idx_movies_metadata_popularity ON public.movies_metadata USING btree (popularity DESC NULLS LAST);

DROP INDEX IF EXISTS idx_movies_metadata_vote_average;
CREATE INDEX idx_movies_metadata_vote_average ON public.movies_metadata USING btree (vote_average DESC NULLS LAST);

DROP INDEX IF EXISTS idx_movies_metadata_release_date;
CREATE INDEX idx_movies_metadata_release_date ON public.movies_metadata USING btree (release_date DESC NULLS LAST);

DROP INDEX IF EXISTS idx_movies_metadata_popularity_vote;
CREATE INDEX idx_movies_metadata_popularity_vote ON public.movies_metadata USING btree (popularity DESC, vote_average DESC);

\echo 'Movies metadata table indexes created ✓'
\echo ''

-- ============================================================================
-- MOVIE GENRES TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for movie_genres table / Tạo index cho bảng movie_genres...'

DROP INDEX IF EXISTS idx_movie_genres_genre_id;
CREATE INDEX idx_movie_genres_genre_id ON public.movie_genres USING btree (genre_id);

DROP INDEX IF EXISTS idx_movie_genres_movie_id;
CREATE INDEX idx_movie_genres_movie_id ON public.movie_genres USING btree (movie_id);

\echo 'Movie genres table indexes created ✓'
\echo ''

-- ============================================================================
-- MOVIE CAST TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for movie_cast table / Tạo index cho bảng movie_cast...'

DROP INDEX IF EXISTS idx_movie_cast_movie_id;
CREATE INDEX idx_movie_cast_movie_id ON public.movie_cast USING btree (movie_id);

DROP INDEX IF EXISTS idx_movie_cast_actor_id;
CREATE INDEX idx_movie_cast_actor_id ON public.movie_cast USING btree (actor_id);

\echo 'Movie cast table indexes created ✓'
\echo ''

-- ============================================================================
-- MOVIE CREW TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for movie_crew table / Tạo index cho bảng movie_crew...'

DROP INDEX IF EXISTS idx_movie_crew_movie_id;
CREATE INDEX idx_movie_crew_movie_id ON public.movie_crew USING btree (movie_id);

DROP INDEX IF EXISTS idx_movie_crew_crew_id;
CREATE INDEX idx_movie_crew_crew_id ON public.movie_crew USING btree (crew_id);

DROP INDEX IF EXISTS idx_movie_crew_job;
CREATE INDEX idx_movie_crew_job ON public.movie_crew USING btree (job);

DROP INDEX IF EXISTS idx_movie_crew_department;
CREATE INDEX idx_movie_crew_department ON public.movie_crew USING btree (department);

\echo 'Movie crew table indexes created ✓'
\echo ''

-- ============================================================================
-- ACTORS TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for actors table / Tạo index cho bảng actors...'

DROP INDEX IF EXISTS idx_actors_name;
CREATE INDEX idx_actors_name ON public.actors USING btree (actor_name);

-- Uncomment if pg_trgm extension is enabled / Bỏ comment nếu đã bật pg_trgm
-- DROP INDEX IF EXISTS idx_actors_name_pattern;
-- CREATE INDEX idx_actors_name_pattern ON public.actors USING gin (actor_name gin_trgm_ops);

\echo 'Actors table indexes created ✓'
\echo ''

-- ============================================================================
-- CREW MEMBERS TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for crew_members table / Tạo index cho bảng crew_members...'

DROP INDEX IF EXISTS idx_crew_members_name;
CREATE INDEX idx_crew_members_name ON public.crew_members USING btree (crew_name);

-- Uncomment if pg_trgm extension is enabled / Bỏ comment nếu đã bật pg_trgm
-- DROP INDEX IF EXISTS idx_crew_members_name_pattern;
-- CREATE INDEX idx_crew_members_name_pattern ON public.crew_members USING gin (crew_name gin_trgm_ops);

\echo 'Crew members table indexes created ✓'
\echo ''

-- ============================================================================
-- GENRES TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for genres table / Tạo index cho bảng genres...'

DROP INDEX IF EXISTS idx_genres_name;
CREATE INDEX idx_genres_name ON public.genres USING btree (name);

\echo 'Genres table indexes created ✓'
\echo ''

-- ============================================================================
-- RATINGS TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for ratings table / Tạo index cho bảng ratings...'

DROP INDEX IF EXISTS idx_ratings_movie_id;
CREATE INDEX idx_ratings_movie_id ON public.ratings USING btree (movie_id);

DROP INDEX IF EXISTS idx_ratings_user_id;
CREATE INDEX idx_ratings_user_id ON public.ratings USING btree (user_id);

DROP INDEX IF EXISTS idx_ratings_timestamp;
CREATE INDEX idx_ratings_timestamp ON public.ratings USING btree ("timestamp" DESC NULLS LAST);

DROP INDEX IF EXISTS idx_ratings_rating;
CREATE INDEX idx_ratings_rating ON public.ratings USING btree (rating);

DROP INDEX IF EXISTS idx_ratings_movie_rating;
CREATE INDEX idx_ratings_movie_rating ON public.ratings USING btree (movie_id, rating);

\echo 'Ratings table indexes created ✓'
\echo ''

-- ============================================================================
-- TAGS TABLE INDEXES
-- ============================================================================
\echo 'Creating indexes for tags table / Tạo index cho bảng tags...'

DROP INDEX IF EXISTS idx_tags_user_id;
CREATE INDEX idx_tags_user_id ON public.tags USING btree (user_id);

DROP INDEX IF EXISTS idx_tags_movie_id;
CREATE INDEX idx_tags_movie_id ON public.tags USING btree (movie_id);

DROP INDEX IF EXISTS idx_tags_timestamp;
CREATE INDEX idx_tags_timestamp ON public.tags USING btree ("timestamp" DESC);

DROP INDEX IF EXISTS idx_tags_tag;
CREATE INDEX idx_tags_tag ON public.tags USING btree (tag);

DROP INDEX IF EXISTS idx_tags_user_timestamp;
CREATE INDEX idx_tags_user_timestamp ON public.tags USING btree (user_id, "timestamp" DESC);

DROP INDEX IF EXISTS idx_tags_movie_timestamp;
CREATE INDEX idx_tags_movie_timestamp ON public.tags USING btree (movie_id, "timestamp" DESC);

\echo 'Tags table indexes created ✓'
\echo ''

-- ============================================================================
-- ANALYZE TABLES / PHÂN TÍCH BẢNG
-- ============================================================================
\echo 'Analyzing tables to update statistics / Phân tích bảng để cập nhật thống kê...'
\echo ''

ANALYZE public.movies;
ANALYZE public.movies_metadata;
ANALYZE public.users;
ANALYZE public.actors;
ANALYZE public.crew_members;
ANALYZE public.genres;
ANALYZE public.movie_cast;
ANALYZE public.movie_crew;
ANALYZE public.movie_genres;
ANALYZE public.ratings;
ANALYZE public.tags;

\echo 'Analysis complete ✓'
\echo ''

-- ============================================================================
-- SUMMARY / TÓNG KẾT
-- ============================================================================
\echo '===================================================================='
\echo 'INDEX CREATION COMPLETE! / HOÀN TẤT TẠO INDEX!'
\echo '===================================================================='
\echo ''
\echo 'Summary / Tóng kết:'
\echo '- All performance indexes have been created / Đã tạo tất cả index tối ưu'
\echo '- Statistics have been updated / Đã cập nhật thống kê'
\echo ''
\echo 'Optional / Tùy chọn:'
\echo '- To enable fuzzy search, run: CREATE EXTENSION IF NOT EXISTS pg_trgm;'
\echo '- Để bật tìm kiếm mờ, chạy: CREATE EXTENSION IF NOT EXISTS pg_trgm;'
\echo '- Then uncomment the GIN indexes in this file and run again'
\echo '- Sau đó bỏ comment các GIN index trong file này và chạy lại'
\echo ''
\echo 'Next steps / Các bước tiếp theo:'
\echo '- Check index usage: SELECT * FROM pg_stat_user_indexes;'
\echo '- Monitor query performance with EXPLAIN ANALYZE'
\echo '- Run VACUUM ANALYZE periodically / Chạy VACUUM ANALYZE định kỳ'
\echo ''
\echo 'Done! / Hoàn tất! ✓'
