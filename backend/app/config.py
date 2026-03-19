from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    fastapi_env: str = "dev"
    mongo_uri: str = "mongodb://localhost:27017/edutrend"
    postgres_dsn: str = "postgresql://postgres:postgres@localhost:5432/edutrend"
    secret_key: str = "change-me"
    access_token_expire_minutes: int = 60

    class Config:
        env_file = ".env"


settings = Settings()
