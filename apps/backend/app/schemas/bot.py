from pydantic import BaseModel
from typing import Optional


class BotChatRequest(BaseModel):
    message: str
    model: Optional[str] = "gpt-3.5-turbo"
    app_id: Optional[str] = None


class BotChatResponse(BaseModel):
    response: str
    model: str
    app_id: str
