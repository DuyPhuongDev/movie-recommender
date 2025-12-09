# Movie Recommender Backend API

FastAPI backend for Movie Recommender application.

## Setup / Cài đặt

1. Create virtual environment / Tạo môi trường ảo:

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies / Cài đặt dependencies:

```bash
pip install -r requirements.txt
```

3. Create `.env` file from `.env.example` and update with your database credentials / Tạo file `.env` từ `.env.example` và cập nhật thông tin database:

```bash
cp .env.example .env
```

4. Run the application / Chạy ứng dụng:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API Documentation / Tài liệu API

After running the application, visit / Sau khi chạy ứng dụng, truy cập:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Project Structure / Cấu trúc dự án

```
BE/
├── app/
│   ├── __init__.py
│   ├── main.py              # Main application file
│   ├── config.py            # Configuration settings
│   ├── database.py          # Database connection
│   ├── models/              # SQLAlchemy models
│   ├── schemas/             # Pydantic schemas
│   ├── routers/             # API routes
│   ├── services/            # Business logic
│   └── utils/               # Utility functions
├── requirements.txt
├── .env.example
└── README.md
```
