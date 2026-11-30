"""Database Connectivity and Session Management."""

import socket
import time
from typing import Generator, Dict, Any
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.core.logging import logger


def _port_reachable(host: str, port: int, timeout: float = 3.0) -> bool:
    """
    Quick TCP-level pre-check to avoid blocking psycopg2 connection
    attempts on unreachable hosts (critical on Python 3.14 + Windows).
    """
    try:
        with socket.create_connection((host, port), timeout=timeout):
            return True
    except (OSError, socket.timeout):
        return False


# Configure SQLAlchemy engine with connection pool
engine = create_engine(
    settings.sqlalchemy_database_uri,
    pool_size=settings.DB_POOL_SIZE,
    max_overflow=settings.DB_MAX_OVERFLOW,
    pool_timeout=settings.DB_POOL_TIMEOUT,
    pool_pre_ping=True,  # Recycle dead connections
    echo=settings.DB_ECHO,
    connect_args={"connect_timeout": 5},  # psycopg2 TCP connect timeout (seconds)
)

# Session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


def get_db() -> Generator[Session, None, None]:
    """
    FastAPI dependency yielding a transactional database session.
    Automatically closes session upon request completion.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def check_db_connectivity() -> Dict[str, Any]:
    """
    Safely ping the database to verify live connectivity.

    Uses a fast TCP socket pre-check before attempting a full SQLAlchemy
    connection so that an unreachable host fails in <3 seconds rather than
    blocking the caller thread for 30+ seconds (Python 3.14 / Windows issue).

    Returns connectivity status, latency in milliseconds, and optional
    error detail — always returns a dict, never raises.
    """
    server_info = f"{settings.POSTGRES_SERVER}:{settings.POSTGRES_PORT}"

    # --- Fast TCP reachability pre-check ---
    if not _port_reachable(settings.POSTGRES_SERVER, settings.POSTGRES_PORT, timeout=3.0):
        logger.warning(
            f"Database port {server_info} is unreachable (TCP pre-check). "
            "Skipping SQLAlchemy connection attempt."
        )
        return {
            "status": "disconnected",
            "latency_ms": None,
            "database": settings.POSTGRES_DB,
            "server": server_info,
            "error": f"TCP connection to {server_info} refused or timed out.",
        }

    # --- Full SQLAlchemy connectivity check ---
    start_time = time.time()
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        latency_ms = round((time.time() - start_time) * 1000, 2)
        return {
            "status": "connected",
            "latency_ms": latency_ms,
            "database": settings.POSTGRES_DB,
            "server": server_info,
            "error": None,
        }
    except SQLAlchemyError as exc:
        logger.warning(f"Database connectivity check failed: {exc}")
        return {
            "status": "disconnected",
            "latency_ms": None,
            "database": settings.POSTGRES_DB,
            "server": server_info,
            "error": str(exc),
        }
    except Exception as exc:
        logger.error(f"Unexpected error checking database: {exc}")
        return {
            "status": "disconnected",
            "latency_ms": None,
            "database": settings.POSTGRES_DB,
            "server": server_info,
            "error": str(exc),
        }
