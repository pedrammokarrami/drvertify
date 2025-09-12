from fastapi import APIRouter, Depends, HTTPException, status, Request, Response
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..services.auth_service import AuthService
from ..schemas.auth import RegisterRequest, LoginRequest, TokenResponse, MeResponse, UserPublic
from ..api.dependencies import get_current_user
from ..core.security import decode_token, verify_token_type
from ..core.config import settings

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse)
async def register(
    user_data: RegisterRequest,
    response: Response,
    db: Session = Depends(get_db)
):
    """Register a new user and auto-login"""
    # Validate password confirmation
    if user_data.password != user_data.password_confirm:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwords do not match"
        )
    
    auth_service = AuthService(db)
    
    try:
        # Register user
        user = auth_service.register_user(user_data.email, user_data.password)
        
        # Issue tokens
        access_token, refresh_token = auth_service.issue_tokens(user)
        
        # Set HTTP-only refresh token cookie
        response.set_cookie(
            key="refresh_token",
            value=refresh_token,
            httponly=True,
            secure=settings.app_env == "production",
            samesite="lax",
            path="/api/auth",
            max_age=settings.refresh_token_days * 24 * 60 * 60
        )
        
        return TokenResponse(access_token=access_token)
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Registration failed"
        )


@router.post("/login", response_model=TokenResponse)
async def login(
    login_data: LoginRequest,
    response: Response,
    db: Session = Depends(get_db)
):
    """Login user"""
    auth_service = AuthService(db)
    
    try:
        # Authenticate user
        user = auth_service.authenticate_user(login_data.email, login_data.password)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        # Issue tokens
        access_token, refresh_token = auth_service.issue_tokens(user)
        
        # Set HTTP-only refresh token cookie
        response.set_cookie(
            key="refresh_token",
            value=refresh_token,
            httponly=True,
            secure=settings.app_env == "production",
            samesite="lax",
            path="/api/auth",
            max_age=settings.refresh_token_days * 24 * 60 * 60
        )
        
        return TokenResponse(access_token=access_token)
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Login failed"
        )


@router.post("/refresh", response_model=TokenResponse)
async def refresh(
    request: Request,
    response: Response,
    db: Session = Depends(get_db)
):
    """Refresh access token using refresh token from cookie"""
    # Get refresh token from cookie
    refresh_token = request.cookies.get("refresh_token")
    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token not found"
        )
    
    try:
        # Decode and verify refresh token
        payload = decode_token(refresh_token)
        verify_token_type(payload, "refresh")
        
        # Get user
        user_id = int(payload["sub"])
        auth_service = AuthService(db)
        user = auth_service.get_user_by_id(user_id)
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        # Issue new tokens (rotate refresh token)
        access_token, new_refresh_token = auth_service.issue_tokens(user)
        
        # Set new HTTP-only refresh token cookie
        response.set_cookie(
            key="refresh_token",
            value=new_refresh_token,
            httponly=True,
            secure=settings.app_env == "production",
            samesite="lax",
            path="/api/auth",
            max_age=settings.refresh_token_days * 24 * 60 * 60
        )
        
        return TokenResponse(access_token=access_token)
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )


@router.get("/me", response_model=MeResponse)
async def get_me(current_user: UserPublic = Depends(get_current_user)):
    """Get current user info"""
    return MeResponse(user=current_user)


@router.post("/logout")
async def logout(response: Response):
    """Logout user and clear refresh token cookie"""
    response.delete_cookie(
        key="refresh_token",
        path="/api/auth"
    )
    return Response(status_code=status.HTTP_204_NO_CONTENT)


