from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import auth, users, movies, genres, ratings, tags

# Create FastAPI application / Tạo ứng dụng FastAPI
app = FastAPI(
    title="Movie Recommender API",
    description="API for Movie Recommender Application / API cho ứng dụng gợi ý phim",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS / Cấu hình CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers / Thêm các router
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(movies.router, prefix="/api")
app.include_router(genres.router, prefix="/api")
app.include_router(ratings.router, prefix="/api")
app.include_router(tags.router, prefix="/api")


@app.get("/")
async def root():
    """
    Root endpoint / Endpoint gốc
    
    Returns:
        dict: Welcome message / Thông điệp chào mừng
    """
    return {
        "message": "Welcome to Movie Recommender API / Chào mừng đến với Movie Recommender API",
        "docs": "/docs",
        "redoc": "/redoc"
    }


@app.get("/health")
async def health_check():
    """
    Health check endpoint / Endpoint kiểm tra sức khỏe
    
    Returns:
        dict: Health status / Trạng thái sức khỏe
    """
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
