from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..core.database import Base


class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    room_id = Column(String, nullable=False, index=True)
    from_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    to_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    body = Column(String, nullable=False)
    app_id = Column(String, nullable=False, default="drvetify")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    from_user = relationship("User", foreign_keys=[from_user_id], back_populates="sent_messages")
    to_user = relationship("User", foreign_keys=[to_user_id], back_populates="received_messages")


# Add relationships to User model
from .user import User
User.sent_messages = relationship("Message", foreign_keys="Message.from_user_id", back_populates="from_user")
User.received_messages = relationship("Message", foreign_keys="Message.to_user_id", back_populates="to_user")
