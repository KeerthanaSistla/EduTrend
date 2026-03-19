from typing import List, Optional
from pydantic import BaseModel, EmailStr


class Token(BaseModel):
    access_token: str
    token_type: str


class UserIn(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    name: str
    email: EmailStr


class Trend(BaseModel):
    id: int
    title: str
    category: str
    growth: int
    popularity: int
    description: str
    skills: List[str]
    timeframe: str
    sources: List[str]


class RAGRequest(BaseModel):
    prompt: str


class RAGResponse(BaseModel):
    answer: str
    source_docs: Optional[List[str]] = []
