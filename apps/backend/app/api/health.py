from fastapi import APIRouter
from ..core.config import settings

router = APIRouter(tags=["health"])


@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "app_name": settings.app_name,
        "app_env": settings.app_env
    }


@router.get("/version")
async def get_version():
    """Get API version"""
    return {
        "version": "1.0.0",
        "app_name": settings.app_name,
        "app_env": settings.app_env
    }
