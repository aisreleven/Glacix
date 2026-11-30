"""GLACIX Control Tower - Backend Application Entrypoint."""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.logging import logger
from app.core.database import check_db_connectivity
from app.core.exceptions import register_exception_handlers
from app.api.v1.router import api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager for startup and shutdown hooks."""
    logger.info(f"Starting {settings.PROJECT_NAME} v{settings.VERSION} [{settings.ENVIRONMENT}]")
    
    # Test database connectivity on boot
    db_status = check_db_connectivity()
    if db_status["status"] == "connected":
        logger.info(f"Database connection verified: {db_status['database']} on {db_status['server']} ({db_status['latency_ms']}ms)")
    else:
        logger.warning(
            f"Database connectivity check at startup reported disconnected: {db_status['error']}. "
            f"Application will continue running; check POSTGRES_* settings in .env."
        )

    yield

    logger.info(f"Shutting down {settings.PROJECT_NAME}...")


def create_application() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    app = FastAPI(
        title=settings.PROJECT_NAME,
        version=settings.VERSION,
        description=(
            "GLACIX Control Tower Enterprise Backend Foundation. "
            "High-frequency IoT sensor telemetry ingestion, fleet tracking, "
            "cold-chain compliance, and predictive AI risk intelligence."
        ),
        openapi_url=f"{settings.API_V1_STR}/openapi.json",
        docs_url="/docs",
        redoc_url="/redoc",
        lifespan=lifespan,
    )

    # Configure CORS for Next.js frontend
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.BACKEND_CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Register centralized exception handlers
    register_exception_handlers(app)

    # Mount API routers
    app.include_router(api_router, prefix=settings.API_V1_STR)

    @app.get("/", tags=["Root"])
    def root():
        """Root API metadata endpoint."""
        return JSONResponse(
            content={
                "project": settings.PROJECT_NAME,
                "version": settings.VERSION,
                "environment": settings.ENVIRONMENT,
                "docs_url": "/docs",
                "health_url": f"{settings.API_V1_STR}/health",
                "tagline": "Beyond Cold. Beyond Limits.",
            }
        )

    return app


app = create_application()
