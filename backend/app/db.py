import asyncio
from typing import Optional

import asyncpg
from motor.motor_asyncio import AsyncIOMotorClient

from .config import settings

mongo_client: Optional[AsyncIOMotorClient] = None
postgres_pool: Optional[asyncpg.Pool] = None


def get_mongo_db():
    if not mongo_client:
        raise RuntimeError("Mongo client not initialized")
    return mongo_client.edutrend


async def init_db():
    global mongo_client, postgres_pool
    mongo_client = AsyncIOMotorClient(settings.mongo_uri)
    try:
        postgres_pool = await asyncpg.create_pool(dsn=settings.postgres_dsn)
        async with postgres_pool.acquire() as conn:
            await conn.execute(
                """
                CREATE TABLE IF NOT EXISTS trends (
                    id SERIAL PRIMARY KEY,
                    title TEXT NOT NULL,
                    category TEXT NOT NULL,
                    growth INT,
                    popularity INT,
                    description TEXT,
                    skills TEXT[],
                    timeframe TEXT,
                    sources TEXT[]
                );
                """,
            )
    except Exception:
        print("Warning: could not connect to PostgreSQL. Running in degraded mode.")
        postgres_pool = None


async def close_db():
    global mongo_client, postgres_pool
    if mongo_client:
        mongo_client.close()
    if postgres_pool:
        await postgres_pool.close()


async def init_demo_trends():
    if not postgres_pool:
        raise RuntimeError("Postgres pool not initialized")
    async with postgres_pool.acquire() as conn:
        await conn.execute(
            "INSERT INTO trends (title, category, growth, popularity, description, skills, timeframe, sources) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT DO NOTHING",
            "Generative AI & LLMs",
            "AI/ML",
            340,
            98,
            "LLMs like GPT-5 and Llama 3 are accelerating AI adoption.",
            ["Python", "LangChain", "Llama 3"],
            "6 months",
            ["GitHub", "Arxiv", "Coursera"],
        )
