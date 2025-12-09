"""
Script to run the FastAPI application
Script để chạy ứng dụng FastAPI
"""
import uvicorn

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,  # Auto-reload on code changes / Tự động reload khi code thay đổi
        log_level="info"
    )
