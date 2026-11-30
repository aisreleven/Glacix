"""API v1 Central Router."""

from fastapi import APIRouter
from app.api.v1.endpoints import health, auth, organizations

api_router = APIRouter()

api_router.include_router(health.router)
api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(organizations.router, prefix="/organizations", tags=["Organizations"])
