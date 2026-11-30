"""Database and Core Configuration Unit Tests."""

from app.core.config import Settings


def test_default_database_settings():
    """Verify default PostgreSQL connection settings and URI construction."""
    config = Settings(
        POSTGRES_SERVER="localhost",
        POSTGRES_PORT=5432,
        POSTGRES_USER="postgres",
        POSTGRES_PASSWORD="test_password",
        POSTGRES_DB="glacix_db",
    )
    expected_uri = "postgresql+psycopg2://postgres:test_password@localhost:5432/glacix_db"
    assert config.sqlalchemy_database_uri == expected_uri


def test_database_url_override():
    """Verify DATABASE_URL environment override takes precedence."""
    override_url = "postgresql+psycopg2://custom_user:custom_pass@db.example.com:5433/custom_db"
    config = Settings(DATABASE_URL=override_url)
    assert config.sqlalchemy_database_uri == override_url


def test_cors_origins_parsing():
    """Verify comma-separated string CORS origins are properly parsed into a list."""
    config = Settings(BACKEND_CORS_ORIGINS="http://localhost:3000,http://app.glacix.io")
    assert "http://localhost:3000" in config.BACKEND_CORS_ORIGINS
    assert "http://app.glacix.io" in config.BACKEND_CORS_ORIGINS
