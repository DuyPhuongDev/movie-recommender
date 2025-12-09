# Movie Recommender API Documentation

# Tài liệu API Movie Recommender

## Base URL

```
http://localhost:8000/api
```

## Authentication / Xác thực

Most endpoints require authentication using Bearer token.
Hầu hết các endpoint yêu cầu xác thực bằng Bearer token.

Include the token in the header:
Thêm token vào header:

```
Authorization: Bearer <your_token>
```

## Endpoints

### Authentication / Xác thực

#### Register / Đăng ký

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "name": "string",
  "password": "string"
}
```

Response / Phản hồi:

```json
{
  "access_token": "string",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "username": "string",
    "name": "string"
  }
}
```

#### Login / Đăng nhập

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
```

### Users / Người dùng

#### Get Current User / Lấy thông tin người dùng hiện tại

```http
GET /api/users/me
Authorization: Bearer <token>
```

#### Get User by ID / Lấy người dùng theo ID

```http
GET /api/users/{user_id}
```

### Movies / Phim

#### Get Movies List / Lấy danh sách phim

```http
GET /api/movies?page=1&page_size=20&search=avengers&genre_id=28&sort_by=popularity
```

Parameters / Tham số:

- `page`: Page number (default: 1) / Số trang (mặc định: 1)
- `page_size`: Items per page (default: 20, max: 100) / Số items mỗi trang
- `search`: Search query / Từ khóa tìm kiếm
- `genre_id`: Filter by genre / Lọc theo thể loại
- `sort_by`: Sort field (popularity, vote_average, release_date) / Trường sắp xếp

#### Get Movie Details / Lấy chi tiết phim

```http
GET /api/movies/{movie_id}
```

#### Get Movie Cast / Lấy diễn viên phim

```http
GET /api/movies/{movie_id}/cast
```

#### Get Movie Crew / Lấy đoàn làm phim

```http
GET /api/movies/{movie_id}/crew
```

### Genres / Thể loại

#### Get All Genres / Lấy tất cả thể loại

```http
GET /api/genres
```

### Ratings / Đánh giá

#### Create/Update Rating / Tạo/Cập nhật đánh giá

```http
POST /api/ratings
Authorization: Bearer <token>
Content-Type: application/json

{
  "movie_id": 1,
  "rating": 4.5
}
```

#### Get My Ratings / Lấy đánh giá của tôi

```http
GET /api/ratings/me?limit=100
Authorization: Bearer <token>
```

#### Get Movie Rating Stats / Lấy thống kê đánh giá phim

```http
GET /api/ratings/movie/{movie_id}
```

#### Get My Rating for a Movie / Lấy đánh giá của tôi cho một phim

```http
GET /api/ratings/movie/{movie_id}/me
Authorization: Bearer <token>
```

#### Delete Rating / Xóa đánh giá

```http
DELETE /api/ratings/movie/{movie_id}
Authorization: Bearer <token>
```

### Tags / Thẻ tag

#### Create Tag / Tạo tag

```http
POST /api/tags
Authorization: Bearer <token>
Content-Type: application/json

{
  "movie_id": 1,
  "tag": "action-packed"
}
```

#### Get My Tags / Lấy tag của tôi

```http
GET /api/tags/me?limit=100
Authorization: Bearer <token>
```

#### Get Movie Tags / Lấy tag của phim

```http
GET /api/tags/movie/{movie_id}?limit=100
```

#### Delete Tag / Xóa tag

```http
DELETE /api/tags/{movie_id}/{tag}
Authorization: Bearer <token>
```

## Error Responses / Phản hồi lỗi

### 400 Bad Request

```json
{
  "detail": "Error message / Thông báo lỗi"
}
```

### 401 Unauthorized

```json
{
  "detail": "Could not validate credentials / Không thể xác thực thông tin đăng nhập"
}
```

### 404 Not Found

```json
{
  "detail": "Resource not found / Không tìm thấy tài nguyên"
}
```

## Testing with cURL

### Register

```bash
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","name":"Test User","password":"testpass123"}'
```

### Login

```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"testpass123"}'
```

### Get Movies

```bash
curl -X GET "http://localhost:8000/api/movies?page=1&page_size=10"
```

### Create Rating

```bash
curl -X POST "http://localhost:8000/api/ratings" \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{"movie_id":1,"rating":4.5}'
```

## Interactive Documentation / Tài liệu tương tác

Visit / Truy cập:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
