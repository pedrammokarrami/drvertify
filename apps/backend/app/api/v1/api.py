from fastapi import APIRouter
from ...api import auth, health, bots

api_router = APIRouter()

# Include all API routers
api_router.include_router(auth.router, prefix="/auth")
api_router.include_router(health.router, prefix="/health")
api_router.include_router(bots.router, prefix="/bots")

