from pydantic_settings import BaseSettings
from pydantic import Field, ConfigDict
from typing import List
import os


class Settings(BaseSettings):
    model_config = ConfigDict(
        extra='ignore', 
        env_file='.env', 
        env_file_encoding='utf-8',
        case_sensitive=False
    )
    
    # Environment variables with proper field mapping
    app_name: str = Field(default="unified-api", validation_alias="APP_NAME")
    app_env: str = Field(default="production", validation_alias="APP_ENV")
    app_port: int = Field(default=8001, validation_alias="APP_PORT")
    database_url: str = Field(default="postgresql+psycopg2://postgres:postgres@postgres:5432/appdb", validation_alias="DATABASE_URL")
    jwt_secret: str = Field(default="change_me_to_secure_random_string", validation_alias="JWT_SECRET")
    jwt_alg: str = Field(default="HS256", validation_alias="JWT_ALG")
    access_token_min: int = Field(default=30, validation_alias="ACCESS_TOKEN_MIN")
    refresh_token_days: int = Field(default=7, validation_alias="REFRESH_TOKEN_DAYS")
    default_app_id: str = Field(default="drvetify", validation_alias="DEFAULT_APP_ID")
    allow_origins: str = Field(default="*", validation_alias="ALLOW_ORIGINS")
    openai_api_key: str | None = Field(default=None, validation_alias="OPENAI_API_KEY")
    
    @property
    def allowed_origins(self) -> List[str]:
        if self.allow_origins == "*":
            return ["*"]
        return [origin.strip() for origin in self.allow_origins.split(",")]


settings = Settings()