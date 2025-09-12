from sqlalchemy.orm import Session
from typing import Tuple, Optional
from fastapi import HTTPException, status
from ..models.user import User
from ..repositories.user_repository import UserRepository
from ..core.security import hash_password, verify_password, create_access_token, create_refresh_token
from ..core.config import settings
import uuid

class AuthService:
    def __init__(self, db: Session):
        self.db = db
        self.user_repo = UserRepository(db)

    def register_user(self, email: str, password: str, app_id: str = None) -> User:
        """Register a new user and return the user object."""
        # Check if user already exists
        existing_user = self.user_repo.get_by_email(email, app_id)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Hash password and create user
        password_hash = hash_password(password)
        user = self.user_repo.create(email, password_hash, app_id or settings.default_app_id)
        
        return user

    def authenticate_user(self, email: str, password: str, app_id: str = None) -> Optional[User]:
        """Authenticate a user by email and password."""
        user = self.user_repo.get_by_email(email, app_id)
        if not user:
            return None
        
        if not verify_password(password, user.password_hash):
            return None
        
        if not user.is_active:
            return None
        
        return user

    def issue_tokens(self, user: User) -> Tuple[str, str]:
        """Issue access and refresh tokens for a user."""
        token_data = {
            "sub": str(user.id),
            "email": user.email,
            "wallet_id": user.wallet_id,
            "app_id": user.app_id
        }
        
        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token(token_data)
        
        return access_token, refresh_token

    def get_user_by_id(self, user_id: int) -> Optional[User]:
        """Get user by ID."""
        return self.user_repo.get_by_id(user_id)