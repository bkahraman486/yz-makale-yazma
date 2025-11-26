from sqlalchemy import Column, Integer, Text, String, DateTime
from sqlalchemy.sql import func
from database import Base

class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)

    # 🔥 Başlık sütunu — sohbetin kısa başlığı için
    title = Column(String(255), nullable=True)

    user_message = Column(Text, nullable=False)
    ai_response = Column(Text)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
