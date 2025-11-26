from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.chat_session import ChatSession
from models.chat_message import ChatMessage
from schemas.chat import (
    ChatSessionCreate,
    ChatMessageCreate,
    ChatSessionResponse,
    ChatMessageResponse,
    ChatSessionDetailResponse,
)

router = APIRouter()  # main.py zaten prefix="/chat" veriyor


# 🟢 1) Yeni sohbet oluştur
@router.post("/create", response_model=ChatSessionResponse)
def create_session(data: ChatSessionCreate, db: Session = Depends(get_db)):
    session = ChatSession(user_id=data.user_id, title=data.title)
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


# 🟠 2) Mesaj kaydet
@router.post("/message", response_model=ChatMessageResponse)
def save_message(data: ChatMessageCreate, db: Session = Depends(get_db)):
    # önce session var mı kontrol et
    session = db.query(ChatSession).filter(ChatSession.id == data.session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Sohbet bulunamadı.")

    msg = ChatMessage(
        session_id=data.session_id,
        role=data.role,
        content=data.content,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg


# 🔵 3) Kullanıcının tüm sohbetlerini getir (sol liste)
@router.get("/list/{user_id}", response_model=list[ChatSessionResponse])
def list_sessions(user_id: int, db: Session = Depends(get_db)):
    sessions = (
        db.query(ChatSession)
        .filter(ChatSession.user_id == user_id)
        .order_by(ChatSession.created_at.desc())
        .all()
    )
    return sessions


# 🟣 4) Bir sohbetin tüm mesajlarını getir
@router.get("/detail/{session_id}", response_model=ChatSessionDetailResponse)
def get_session_detail(session_id: int, db: Session = Depends(get_db)):
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Sohbet bulunamadı.")

    messages = (
        db.query(ChatMessage)
        .filter(ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.asc())
        .all()
    )

    return {
        "id": session.id,
        "title": session.title,
        "messages": messages,
    }
