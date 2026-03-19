# EduTrend Backend Scaffold

This backend scaffold includes:
- FastAPI API server
- MongoDB user data model (via Motor)
- PostgreSQL trends storage (via asyncpg)
- Simple AI Mentor RAG endpoint stub
- OAuth2 password flow and placeholder OAuth route

## Quick start

1. Create Python virtual environment and install dependencies:

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

2. Set environment variables (use `.env` file):

```env
FASTAPI_ENV=dev
MONGO_URI=mongodb://localhost:27017/edutrend
POSTGRES_DSN=postgresql://postgres:postgres@localhost:5432/edutrend
SECRET_KEY=change-me
```

3. Run migrations / create tables:

```bash
python -m app.db init_db
```

4. Run server:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Docker Compose

Use `docker compose up` to launch postgres + mongo.
