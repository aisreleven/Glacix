"""System Health Check Endpoint."""

import datetime
from fastapi import APIRouter, status
from app.core.config import settings
from app.core.database import check_db_connectivity
from app.schemas.health import HealthResponse, DatabaseHealth

router = APIRouter()


@router.get(
    "/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="System and Database Health Check",
    description="Check the status of the GLACIX API service and verify PostgreSQL database connectivity.",
    tags=["System"],
)
def get_system_health() -> HealthResponse:
    """Check application health and test live database connection."""
    db_status = check_db_connectivity()

    return HealthResponse(
        status="ok",
        project=settings.PROJECT_NAME,
        version=settings.VERSION,
        environment=settings.ENVIRONMENT,
        timestamp=datetime.datetime.now(datetime.timezone.utc).isoformat(),
        database=DatabaseHealth(
            status=db_status["status"],
            database=db_status["database"],
            server=db_status["server"],
            latency_ms=db_status["latency_ms"],
            error=db_status["error"],
        ),
    )
