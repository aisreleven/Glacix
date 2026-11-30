"""Health Check Pydantic Schemas."""

from typing import Optional
from pydantic import BaseModel, Field


class DatabaseHealth(BaseModel):
    """Database connectivity diagnostic status."""

    status: str = Field(..., description="'connected' or 'disconnected'")
    database: str = Field(..., description="Target database name")
    server: str = Field(..., description="Database host and port")
    latency_ms: Optional[float] = Field(None, description="Roundtrip query latency in ms")
    error: Optional[str] = Field(None, description="Error detail if disconnected")


class HealthResponse(BaseModel):
    """Global system health response schema."""

    status: str = Field("ok", description="Overall system health status")
    project: str = Field(..., description="Project name")
    version: str = Field(..., description="Service version")
    environment: str = Field(..., description="Active environment name")
    timestamp: str = Field(..., description="Current UTC ISO8601 timestamp")
    database: DatabaseHealth = Field(..., description="Database connectivity details")
