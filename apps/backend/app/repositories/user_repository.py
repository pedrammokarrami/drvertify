from sqlalchemy.orm import Session
from typing import Optional
from ..models.user import User
from ..core.config import settings


class UserRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_email(self, email: str, app_id: str = None) -> Optional[User]:
        query = self.db.query(User).filter(User.email == email)
        if app_id:
            query = query.filter(User.app_id == app_id)
        return query.first()

    def get_by_wallet_id(self, wallet_id: str) -> Optional[User]:
        return self.db.query(User).filter(User.wallet_id == wallet_id).first()

    def get_by_id(self, user_id: int) -> Optional[User]:
        return self.db.query(User).filter(User.id == user_id).first()

    def create(self, email: str, password_hash: str, app_id: str = None) -> User:
        import uuid
        wallet_id = str(uuid.uuid4())
        
        user = User(
            email=email,
            password_hash=password_hash,
            wallet_id=wallet_id,
            app_id=app_id or settings.default_app_id
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def update(self, user: User) -> User:
        self.db.commit()
        self.db.refresh(user)
        return user
