from fastapi import Depends, HTTPException, status, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from typing import Optional
from ..core.database import get_db
from ..core.security import decode_token, verify_token_type
from ..services.auth_service import AuthService
from ..schemas.auth import UserPublic
from ..core.config import settings

security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> UserPublic:
    """Get current authenticated user"""
    token = credentials.credentials
    
    try:
        # Decode and verify access token
        payload = decode_token(token)
        verify_token_type(payload, "access")
        
        user_id = int(payload["sub"])
        auth_service = AuthService(db)
        user = auth_service.get_user_by_id(user_id)
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        return UserPublic.model_validate(user)
        
    except (ValueError, KeyError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token payload"
        )
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials"
        )


def get_app_id(x_app_id: Optional[str] = Header(None)) -> str:
    """Get app_id from header or use default"""
    return x_app_id or settings.default_app_id
