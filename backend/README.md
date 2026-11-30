# GLACIX Control Tower — Backend (Stage 1 Foundation)

> **Platform:** Enterprise Cold-Chain Telemetry, Hardware Monitoring & AI Risk Intelligence  
> **Component:** Backend API Service & Database Foundation (Stage 1)

---

## 1. Overview

This is **Stage 1 (Backend Foundation)** of the **GLACIX Control Tower** backend. It establishes a modular, production-ready foundation designed to power the existing Next.js frontend with enterprise-grade stability, database connectivity, and automated schema migrations.

### Stage 1 Scope:
- **FastAPI** application with lifespan management and structured logging.
- **PostgreSQL** database connectivity with SQLAlchemy 2.0 connection pooling.
- **Alembic** migration environment and baseline migration.
- **Pydantic v2** environment settings and schema validation.
- **CORS** middleware pre-configured for the Next.js frontend (`http://localhost:3000`).
- **Health Check API** (`GET /api/v1/health`) with live database ping and latency reporting.
- **Centralized Error Handling** for standard HTTP and validation errors.
- **Modular Directory Architecture** prepared for repositories, services, and future data models.

---

## 2. Directory Structure

```text
backend/
├── app/
│   ├── main.py                  # FastAPI application entrypoint & middleware
│   ├── core/
│   │   ├── config.py            # Environment settings via Pydantic BaseSettings
│   │   ├── database.py          # SQLAlchemy engine, session maker & connection tester
│   │   ├── exceptions.py        # Centralized exception handlers
│   │   └── logging.py           # Structured application logging
│   ├── models/
│   │   └── base.py              # Declarative Base & TimestampMixin
│   ├── schemas/
│   │   └── health.py            # Health check Pydantic schemas
│   ├── api/
│   │   └── v1/
│   │       ├── router.py        # Central API v1 router
│   │       └── endpoints/
│   │           └── health.py    # GET /api/v1/health endpoint
│   ├── services/                # Business services layer (Stage 2+)
│   └── repositories/            # Data access layer (Stage 2+)
├── migrations/
│   ├── env.py                   # Alembic runtime environment
│   ├── script.py.mako           # Migration script template
│   └── versions/
│       └── 0001_initial_schema.py # Initial baseline migration
├── tests/
│   ├── conftest.py              # TestClient fixtures
│   └── test_health.py           # Health check and CORS tests
├── alembic.ini                  # Alembic migration configuration
├── requirements.txt             # Python dependencies
├── .env.example                 # Environment variables template
├── .env                         # Local environment configuration
└── README.md                    # Backend documentation and usage guide
```

---

## 3. Prerequisites

- **Python:** 3.10+ (tested on Python 3.14)
- **PostgreSQL:** 14+ (optional for initial boot, required for database operations)

---

## 4. Installation & Setup

### Step 1: Navigate to the backend directory
```bash
cd backend
```

### Step 2: Create a virtual environment
```bash
python -m venv .venv
```

### Step 3: Activate the virtual environment
- **Windows (PowerShell):**
  ```powershell
  .\.venv\Scripts\Activate.ps1
  ```
- **Windows (CMD):**
  ```cmd
  .\.venv\Scripts\activate.bat
  ```
- **macOS / Linux:**
  ```bash
  source .venv/bin/activate
  ```

### Step 4: Install dependencies
```bash
pip install -r requirements.txt
```

### Step 5: Configure Environment Variables
Copy `.env.example` to `.env` (already created with local defaults):
```bash
cp .env.example .env
```

Configure your PostgreSQL credentials in `.env`:
```env
POSTGRES_SERVER="localhost"
POSTGRES_PORT=5432
POSTGRES_USER="postgres"
POSTGRES_PASSWORD="your_postgres_password"
POSTGRES_DB="glacix_db"
```

---

## 5. Running the Application

Start the FastAPI application with Uvicorn:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Or run directly from the virtual environment:
```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

The server will be available at:
- **Base API:** [http://localhost:8000](http://localhost:8000)
- **Swagger Documentation:** [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc Documentation:** [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **Health Check Endpoint:** [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)

---

## 6. Database Migrations (Alembic)

To run pending database migrations:
```bash
alembic upgrade head
```

To create a new revision when new models are added in future stages:
```bash
alembic revision --autogenerate -m "create_initial_models"
```

---

## 7. Running Tests

Run the test suite with `pytest`:

```bash
pytest
```

Or from the project root:
```powershell
.\backend\.venv\Scripts\python.exe -m pytest backend/tests
```

All health check and CORS assertion tests will execute against the FastAPI application.

---

## 8. Health Check Endpoint Details

### `GET /api/v1/health`

#### Example Response (Database Connected):
```json
{
  "status": "ok",
  "project": "GLACIX Control Tower Backend",
  "version": "1.0.0",
  "environment": "development",
  "timestamp": "2026-11-11T22:45:00.000000+00:00",
  "database": {
    "status": "connected",
    "database": "glacix_db",
    "server": "localhost:5432",
    "latency_ms": 1.42,
    "error": null
  }
}
```

#### Example Response (Database Offline / Not Yet Started):
```json
{
  "status": "ok",
  "project": "GLACIX Control Tower Backend",
  "version": "1.0.0",
  "environment": "development",
  "timestamp": "2026-11-11T22:45:00.000000+00:00",
  "database": {
    "status": "disconnected",
    "database": "glacix_db",
    "server": "localhost:5432",
    "latency_ms": null,
    "error": "could not connect to server: Connection refused (0x0000274D/10061)"
  }
}
```

The endpoint remains resilient and operational even when the database server is starting up or undergoing maintenance.
