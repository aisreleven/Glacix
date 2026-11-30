"""Health Check and Core Foundation Tests."""

from fastapi.testclient import TestClient


def test_root_endpoint(client: TestClient):
    """Test root metadata endpoint returns 200 and project information."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "project" in data
    assert "version" in data
    assert data["docs_url"] == "/docs"
    assert data["health_url"] == "/api/v1/health"


def test_health_check_endpoint(client: TestClient):
    """Test GET /api/v1/health returns 200 and conforms to HealthResponse schema."""
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()

    # Validate top-level schema fields
    assert data["status"] == "ok"
    assert "project" in data
    assert "version" in data
    assert "environment" in data
    assert "timestamp" in data
    assert "database" in data

    # Validate database health structure
    db_health = data["database"]
    assert "status" in db_health
    assert db_health["status"] in ["connected", "disconnected"]
    assert "database" in db_health
    assert "server" in db_health


def test_cors_headers(client: TestClient):
    """Test CORS headers are returned for configured frontend origin."""
    response = client.options(
        "/api/v1/health",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"


def test_openapi_schema_available(client: TestClient):
    """Test OpenAPI specification is accessible and valid JSON."""
    response = client.get("/api/v1/openapi.json")
    assert response.status_code == 200
    schema = response.json()
    assert "openapi" in schema
    assert "paths" in schema
    assert "/api/v1/health" in schema["paths"]


def test_custom_404_handling(client: TestClient):
    """Test non-existent route returns 404 with structured JSON error payload."""
    response = client.get("/api/v1/nonexistent-endpoint")
    assert response.status_code == 404
    data = response.json()
    assert data.get("error") is True
    assert "message" in data
