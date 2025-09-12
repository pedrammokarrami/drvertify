from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class MessageCreate(BaseModel):
    room_id: str
    to_user_id: Optional[int] = None
    body: str
    app_id: Optional[str] = None


class MessageResponse(BaseModel):
    id: int
    room_id: str
    from_user_id: int
    to_user_id: Optional[int]
    body: str
    app_id: str
    created_at: datetime

    class Config:
        from_attributes = True
