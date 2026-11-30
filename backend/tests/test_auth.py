"""Authentication and User Lifecycle Integration Tests."""

from datetime import timedelta
from fastapi.testclient import TestClient

from app.core.security import create_access_token


def test_register_success(client: TestClient):
    """Test successful user registration returns a valid JWT access token."""
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "sarah.connor@cyberdyne.com",
            "password": "Password123!",
            "full_name": "Sarah Connor",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["expires_in"] > 0


def test_register_duplicate_email(client: TestClient):
    """Test registering with an existing email returns 409 Conflict."""
    payload = {
        "email": "duplicate@test.com",
        "password": "Password123!",
        "full_name": "First User",
    }
    resp1 = client.post("/api/v1/auth/register", json=payload)
    assert resp1.status_code == 201

    resp2 = client.post("/api/v1/auth/register", json=payload)
    assert resp2.status_code == 409
    assert "already exists" in resp2.json()["detail"]


def test_register_validation_error(client: TestClient):
    """Test registration rejects weak password (less than 8 chars)."""
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "short@test.com",
            "password": "short",
            "full_name": "Short Password",
        },
    )
    assert response.status_code == 422


def test_login_success(client: TestClient):
    """Test logging in with correct credentials returns a JWT access token."""
    # Register first
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "login_user@test.com",
            "password": "SecurePassword123",
            "full_name": "Login User",
        },
    )

    # Login
    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": "login_user@test.com",
            "password": "SecurePassword123",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_incorrect_password(client: TestClient):
    """Test logging in with incorrect password returns 401 Unauthorized."""
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "wrong_pw@test.com",
            "password": "CorrectPassword123",
            "full_name": "Wrong Password Test",
        },
    )

    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": "wrong_pw@test.com",
            "password": "TotallyWrongPassword!",
        },
    )
    assert response.status_code == 401
    assert "Incorrect email or password" in response.json()["detail"]


def test_login_nonexistent_user(client: TestClient):
    """Test logging in with unregistered email returns 401 Unauthorized."""
    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": "ghost@doesnotexist.com",
            "password": "AnyPassword123",
        },
    )
    assert response.status_code == 401


def test_get_current_user_profile(client: TestClient):
    """Test GET /api/v1/auth/me returns authenticated user's profile."""
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "email": "profile_user@test.com",
            "password": "Password123!",
            "full_name": "Profile User",
        },
    )
    token = reg.json()["access_token"]

    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "profile_user@test.com"
    assert data["full_name"] == "Profile User"
    assert data["is_active"] is True
    assert "id" in data


def test_get_current_user_no_token(client: TestClient):
    """Test GET /api/v1/auth/me without authorization header returns 401."""
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401


def test_get_current_user_invalid_jwt(client: TestClient):
    """Test GET /api/v1/auth/me with corrupted JWT token returns 401."""
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer not-a-valid-jwt-token"},
    )
    assert response.status_code == 401


def test_get_current_user_expired_jwt(client: TestClient):
    """Test GET /api/v1/auth/me with expired JWT returns 401 Unauthorized."""
    # Generate an already-expired token (-10 minutes)
    expired_token = create_access_token(
        subject="1",
        expires_delta=timedelta(minutes=-10),
    )
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {expired_token}"},
    )
    assert response.status_code == 401
