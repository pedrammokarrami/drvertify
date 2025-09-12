from sqlalchemy.orm import Session
from typing import List
from ..repositories.message_repository import MessageRepository
from ..schemas.message import MessageCreate, MessageResponse


class MessageService:
    def __init__(self, db: Session):
        self.db = db
        self.message_repo = MessageRepository(db)

    def create_message(self, message_data: MessageCreate, from_user_id: int) -> MessageResponse:
        message = self.message_repo.create(
            room_id=message_data.room_id,
            from_user_id=from_user_id,
            body=message_data.body,
            to_user_id=message_data.to_user_id,
            app_id=message_data.app_id or "drvetify"
        )
        
        return MessageResponse(
            id=message.id,
            room_id=message.room_id,
            from_user_id=message.from_user_id,
            to_user_id=message.to_user_id,
            body=message.body,
            app_id=message.app_id,
            created_at=message.created_at
        )

    def get_room_messages(self, room_id: str, limit: int = 50) -> List[MessageResponse]:
        messages = self.message_repo.get_room_messages(room_id, limit)
        return [
            MessageResponse(
                id=msg.id,
                room_id=msg.room_id,
                from_user_id=msg.from_user_id,
                to_user_id=msg.to_user_id,
                body=msg.body,
                app_id=msg.app_id,
                created_at=msg.created_at
            )
            for msg in messages
        ]
