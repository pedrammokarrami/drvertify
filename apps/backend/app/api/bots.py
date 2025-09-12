from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..services.bot_service import BotService
from ..schemas.bot import BotChatRequest, BotChatResponse
from ..api.dependencies import get_current_user, get_app_id

router = APIRouter(prefix="/bots", tags=["bots"])


@router.post("/{bot_id}/chat", response_model=BotChatResponse)
async def chat_with_bot(
    bot_id: str,
    request_data: BotChatRequest,
    request: Request,
    current_user: dict = Depends(get_current_user),
    app_id: str = Depends(get_app_id),
    db: Session = Depends(get_db)
):
    """Chat with a bot"""
    bot_service = BotService(db)
    
    # Use app_id from request body or header
    request_data.app_id = request_data.app_id or app_id
    
    # Get client IP
    client_ip = request.client.host
    
    try:
        response = bot_service.chat(
            request=request_data,
            user_id=current_user.id,
            user_ip=client_ip
        )
        return response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Bot chat failed: {str(e)}"
        )
