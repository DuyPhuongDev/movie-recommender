# Quick Start Guide / Hướng dẫn nhanh

## Đã sửa / Fixed Issues

✅ **Reserved keyword 'metadata'** - Đã đổi thành `movie_metadata` trong Movie model  
✅ **Import paths** - Đã cập nhật tất cả imports để sử dụng relative imports

## Cài đặt nhanh / Quick Setup

### 1. Tạo virtual environment / Create virtual environment

```bash
cd /Users/dphuong/Desktop/movie_recommender/BE
python -m venv venv
source venv/bin/activate  # macOS/Linux
```

### 2. Cài đặt dependencies / Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Tạo file .env / Create .env file

```bash
# Tạo file .env với nội dung sau:
DATABASE_URL=postgresql://your_username:your_password@localhost:5432/movie_db
SECRET_KEY=your-secret-key-change-this-in-production-use-random-string
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Để tạo SECRET_KEY ngẫu nhiên / To generate a random SECRET_KEY:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

### 4. Chạy ứng dụng / Run the application

```bash
# Từ thư mục BE / From BE directory
python run.py

# Hoặc / Or:
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Kiểm tra / Testing

### Kiểm tra API đang chạy / Check if API is running

```bash
curl http://localhost:8000/health
```

Kết quả mong đợi / Expected result:

```json
{ "status": "healthy" }
```

### Truy cập documentation / Access documentation

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Test API Endpoints

### 1. Đăng ký người dùng / Register a user

```bash
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "name": "Test User",
    "password": "testpassword123"
  }'
```

### 2. Đăng nhập / Login

```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpassword123"
  }'
```

Lưu `access_token` từ response để sử dụng cho các request tiếp theo.  
Save the `access_token` from the response for subsequent requests.

### 3. Lấy danh sách phim / Get movies list

```bash
curl -X GET "http://localhost:8000/api/movies?page=1&page_size=10"
```

### 4. Tạo rating / Create a rating

```bash
curl -X POST "http://localhost:8000/api/ratings" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "movie_id": 1,
    "rating": 4.5
  }'
```

## Cấu trúc Database / Database Structure

Đảm bảo database PostgreSQL đang chạy và đã import file `db/movies.sql`.  
Ensure PostgreSQL database is running and the `db/movies.sql` file has been imported.

```bash
# Import database schema
psql -U your_username -d movie_db -f db/movies.sql
```

## Troubleshooting / Khắc phục sự cố

### Lỗi kết nối database / Database connection error

- Kiểm tra PostgreSQL đang chạy / Check PostgreSQL is running
- Kiểm tra thông tin kết nối trong file `.env` / Check connection info in `.env` file
- Thử kết nối thủ công / Try manual connection:
  ```bash
  psql -U your_username -d movie_db
  ```

### Lỗi import module / Module import error

- Đảm bảo bạn đang ở trong thư mục `BE` (không phải `BE/app`) / Ensure you're in the `BE` directory (not `BE/app`)
- Chạy từ thư mục BE / Run from BE directory:
  ```bash
  cd /Users/dphuong/Desktop/movie_recommender/BE
  python run.py
  ```

### Port đã được sử dụng / Port already in use

```bash
# Tìm process đang sử dụng port 8000
lsof -i :8000

# Kill process
kill -9 <PID>
```

## Các thay đổi quan trọng / Important Changes

1. **Movie Model**: Đã đổi `metadata` → `movie_metadata` do `metadata` là reserved keyword trong SQLAlchemy
2. **Imports**: Tất cả imports sử dụng `app.` prefix để đảm bảo hoạt động đúng khi chạy từ thư mục BE
3. **Run Location**: Luôn chạy từ thư mục BE, không phải từ thư mục app / Always run from BE directory, not from app directory

## Cấu trúc API / API Structure

```
/api
├── /auth
│   ├── POST /register
│   └── POST /login
├── /users
│   ├── GET /me
│   └── GET /{user_id}
├── /movies
│   ├── GET /
│   ├── GET /{movie_id}
│   ├── GET /{movie_id}/cast
│   └── GET /{movie_id}/crew
├── /genres
│   └── GET /
├── /ratings
│   ├── POST /
│   ├── GET /me
│   ├── GET /movie/{movie_id}
│   ├── GET /movie/{movie_id}/me
│   └── DELETE /movie/{movie_id}
└── /tags
    ├── POST /
    ├── GET /me
    ├── GET /movie/{movie_id}
    └── DELETE /{movie_id}/{tag}
```

## Hỗ trợ / Support

Nếu gặp vấn đề, hãy kiểm tra:  
If you encounter issues, check:

1. Logs trong terminal / Terminal logs
2. PostgreSQL logs
3. File `.env` configuration
4. Database connection

Chúc may mắn! / Good luck! 🚀
