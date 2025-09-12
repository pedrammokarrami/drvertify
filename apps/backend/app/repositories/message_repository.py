from sqlalchemy.orm import Session
from typing import List, Optional
from ..models.message import Message


class MessageRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, room_id: str, from_user_id: int, body: str, 
               to_user_id: int = None, app_id: str = None) -> Message:
        message = Message(
            room_id=room_id,
            from_user_id=from_user_id,
            to_user_id=to_user_id,
            body=body,
            app_id=app_id or "drvetify"
        )
        self.db.add(message)
        self.db.commit()
        self.db.refresh(message)
        return message

    def get_room_messages(self, room_id: str, limit: int = 50) -> List[Message]:
        return (self.db.query(Message)
                .filter(Message.room_id == room_id)
                .order_by(Message.created_at.desc())
                .limit(limit)
                .all())

    def get_by_id(self, message_id: int) -> Optional[Message]:
        return self.db.query(Message).filter(Message.id == message_id).first()
