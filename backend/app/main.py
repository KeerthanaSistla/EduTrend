from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .db import init_db, close_db
from .routes.auth import router as auth_router
from .routes.trends import router as trends_router
from .routes.mentor import router as mentor_router

app = FastAPI(title="EduTrend Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    await init_db()

@app.on_event("shutdown")
async def shutdown():
    await close_db()

app.include_router(auth_router)
app.include_router(trends_router)
app.include_router(mentor_router)

@app.get("/")
def root():
    return {"status": "ok", "service": "EduTrend Backend"}
