from sqlalchemy.orm import Session
from typing import Optional
import openai
import json
import re
from ..repositories.user_location_repository import UserLocationRepository
from ..core.config import settings
from ..schemas.bot import BotChatRequest, BotChatResponse


class BotService:
    def __init__(self, db: Session):
        self.db = db
        self.location_repo = UserLocationRepository(db)

    def chat(self, request: BotChatRequest, user_id: int, user_ip: str) -> BotChatResponse:
        # Save user location (mock lat/lon for now)
        self.location_repo.create(user_id=user_id, ip=user_ip, lat=0.0, lon=0.0)
        self.location_repo.cleanup_old_locations(user_id, keep_count=3)

        # Detect user language
        user_language = self._detect_language(request.message)
        
        # Get response based on OpenAI API key availability
        if settings.openai_api_key:
            response = self._get_openai_response(request.message, user_language, request.model)
        else:
            response = self._get_mock_response(request.message, user_language)

        return BotChatResponse(
            response=response,
            model=request.model or "gpt-3.5-turbo",
            app_id=request.app_id or settings.default_app_id
        )

    def _detect_language(self, text: str) -> str:
        """Simple language detection based on character patterns"""
        if re.search(r'[\u4e00-\u9fff]', text):  # Chinese
            return 'zh'
        elif re.search(r'[\u3040-\u309f\u30a0-\u30ff]', text):  # Japanese
            return 'ja'
        elif re.search(r'[\u0400-\u04ff]', text):  # Russian/Cyrillic
            return 'ru'
        elif re.search(r'[\u0600-\u06ff]', text):  # Arabic
            return 'ar'
        else:
            return 'en'  # Default to English

    def _get_openai_response(self, message: str, language: str, model: str) -> str:
        """Get response from OpenAI API"""
        try:
            client = openai.OpenAI(api_key=settings.openai_api_key)
            
            # Create language-specific prompt
            language_prompts = {
                'en': "Respond in English:",
                'zh': "用中文回复:",
                'ja': "日本語で返答してください:",
                'ru': "Ответьте на русском языке:",
                'ar': "أجب باللغة العربية:"
            }
            
            prompt = f"{language_prompts.get(language, language_prompts['en'])} {message}"
            
            response = client.chat.completions.create(
                model=model or "gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=500,
                temperature=0.7
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            return f"Sorry, I encountered an error: {str(e)}"

    def _get_mock_response(self, message: str, language: str) -> str:
        """Get mock response when OpenAI API key is not available"""
        responses = {
            'en': f"Mock response to: {message}. This is a demo response since no OpenAI API key is configured.",
            'zh': f"模拟回复：{message}。由于未配置OpenAI API密钥，这是一个演示回复。",
            'ja': f"モック応答：{message}。OpenAI APIキーが設定されていないため、これはデモ応答です。",
            'ru': f"Мок-ответ на: {message}. Это демо-ответ, поскольку ключ OpenAI API не настроен.",
            'ar': f"رد وهمي على: {message}. هذا رد تجريبي لأن مفتاح OpenAI API غير مُكوَّن."
        }
        
        return responses.get(language, responses['en'])
