from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Dict, List
import json
import asyncio
from ..core.database import get_db
from ..core.security import decode_token, verify_token_type
from ..services.message_service import MessageService
from ..schemas.message import MessageCreate

websocket_router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, room_id: str):
        await websocket.accept()
        if room_id not in self.active_connections:
            self.active_connections[room_id] = []
        self.active_connections[room_id].append(websocket)

    def disconnect(self, websocket: WebSocket, room_id: str):
        if room_id in self.active_connections:
            self.active_connections[room_id].remove(websocket)
            if not self.active_connections[room_id]:
                del self.active_connections[room_id]

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast_to_room(self, message: str, room_id: str):
        if room_id in self.active_connections:
            for connection in self.active_connections[room_id]:
                try:
                    await connection.send_text(message)
                except:
                    # Remove broken connections
                    self.active_connections[room_id].remove(connection)

manager = ConnectionManager()


async def get_user_from_token(token: str, db: Session) -> dict:
    """Extract user from JWT token"""
    payload = decode_token(token)
    verify_token_type(payload, "access")
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token payload"
        )
    
    from ..repositories.user_repository import UserRepository
    user_repo = UserRepository(db)
    user = user_repo.get_by_id(int(user_id))
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )
    
    return {
        "id": user.id,
        "email": user.email,
        "app_id": user.app_id
    }


async def websocket_chat_endpoint(websocket: WebSocket, room_id: str):
    """WebSocket endpoint for chat"""
    # Get database session
    db = next(get_db())
    message_service = MessageService(db)
    
    try:
        # Get token from query parameters
        token = websocket.query_params.get("token")
        if not token:
            await websocket.close(code=1008, reason="No token provided")
            return
        
        # Authenticate user
        user = await get_user_from_token(token, db)
        
        # Connect to room
        await manager.connect(websocket, room_id)
        
        # Send welcome message
        await manager.send_personal_message(
            json.dumps({
                "type": "system",
                "message": f"Connected to room {room_id}",
                "user_id": user["id"]
            }),
            websocket
        )
        
        # Listen for messages
        while True:
            try:
                data = await websocket.receive_text()
                message_data = json.loads(data)
                
                # Create message in database
                message_create = MessageCreate(
                    room_id=room_id,
                    body=message_data.get("message", ""),
                    app_id=user["app_id"]
                )
                
                saved_message = message_service.create_message(
                    message_create, 
                    user["id"]
                )
                
                # Broadcast to all users in room
                broadcast_data = {
                    "type": "message",
                    "id": saved_message.id,
                    "room_id": saved_message.room_id,
                    "from_user_id": saved_message.from_user_id,
                    "body": saved_message.body,
                    "created_at": saved_message.created_at.isoformat(),
                    "app_id": saved_message.app_id
                }
                
                await manager.broadcast_to_room(
                    json.dumps(broadcast_data),
                    room_id
                )
                
            except WebSocketDisconnect:
                break
            except json.JSONDecodeError:
                await manager.send_personal_message(
                    json.dumps({
                        "type": "error",
                        "message": "Invalid JSON format"
                    }),
                    websocket
                )
            except Exception as e:
                await manager.send_personal_message(
                    json.dumps({
                        "type": "error",
                        "message": f"Error: {str(e)}"
                    }),
                    websocket
                )
    
    except HTTPException as e:
        await websocket.close(code=1008, reason=str(e.detail))
    except Exception as e:
        await websocket.close(code=1011, reason="Internal server error")
    finally:
        manager.disconnect(websocket, room_id)
        db.close()


@websocket_router.websocket("/chat/{room_id}")
async def websocket_endpoint(websocket: WebSocket, room_id: str):
    """WebSocket endpoint for chat rooms"""
    await websocket_chat_endpoint(websocket, room_id)
