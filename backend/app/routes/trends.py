from fastapi import APIRouter
from ..db import postgres_pool
from ..schemas import Trend

router = APIRouter(prefix="/trends", tags=["trends"])

sample_trends = [
    {
        "id": 1,
        "title": "Generative AI & Large Language Models",
        "category": "AI/ML",
        "growth": 340,
        "popularity": 98,
        "description": "LLMs like GPT-5 and Llama 3 are revolutionizing how we interact with technology.",
        "skills": ["Python", "PyTorch", "Transformers", "LangChain", "MLOps"],
        "timeframe": "6 months",
        "sources": ["Coursera", "Udemy", "LinkedIn Jobs"],
    },
    {
        "id": 2,
        "title": "Blockchain & Web3 Developer",
        "category": "Blockchain",
        "growth": 172,
        "popularity": 84,
        "description": "Blockchain and Web3 remain critical for tokenized systems and decentralized apps.",
        "skills": ["Solidity", "Rust", "Smart Contracts", "Web3.js", "Security"],
        "timeframe": "4 months",
        "sources": ["GitHub", "CoinDesk", "Developer Docs"],
    },
    {
        "id": 3,
        "title": "Data Engineering & Modern Data Stack",
        "category": "Data Science",
        "growth": 155,
        "popularity": 92,
        "description": "Data engineering and modern analytics pipelines remain high-demand skills.",
        "skills": ["SQL", "dbt", "Airflow", "Snowflake", "Python"],
        "timeframe": "5 months",
        "sources": ["Medium", "Data Council", "LinkedIn"],
    },
    {
        "id": 4,
        "title": "Edge Computing & IoT Intelligence",
        "category": "Cloud",
        "growth": 145,
        "popularity": 78,
        "description": "Edge-native architectures and AI at the edge are accelerating across industries.",
        "skills": ["AWS IoT", "Kubernetes", "Docker", "MQTT", "Python"],
        "timeframe": "6 months",
        "sources": ["AWS Blog", "IEEE", "edX"],
    },
    {
        "id": 5,
        "title": "Zero Trust & Cloud Security",
        "category": "Cybersecurity",
        "growth": 130,
        "popularity": 83,
        "description": "Zero trust frameworks and cloud security operations are critical across enterprises.",
        "skills": ["IAM", "SIEM", "Network Security", "Python", "Cloud Security"],
        "timeframe": "6 months",
        "sources": ["NIST", "Gartner", "SANS"],
    },
]

@router.get("/", response_model=list[Trend])
async def list_trends():
    if postgres_pool is None:
        return [Trend(**t) for t in sample_trends]
    async with postgres_pool.acquire() as conn:
        rows = await conn.fetch("SELECT * FROM trends ORDER BY growth DESC LIMIT 50")
    return [
        Trend(
            id=row["id"],
            title=row["title"],
            category=row["category"],
            growth=row["growth"],
            popularity=row["popularity"],
            description=row["description"],
            skills=row["skills"],
            timeframe=row["timeframe"],
            sources=row["sources"],
        )
        for row in rows
    ]
