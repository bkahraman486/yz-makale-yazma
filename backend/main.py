from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ROUTER IMPORTLARI (DÜZELTİLDİ)
from api.auth import router as auth_router
from api.chat import router as chat_router
from api.admin import router as admin_router

from database import Base, engine

# MODELLER
from models.chat_session import ChatSession
from models.chat_message import ChatMessage
from models.article import Article


# Tüm tabloları oluştur
Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS AYARLARI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ROUTER'LARI EKLE
app.include_router(auth_router, prefix="/auth", tags=["Auth"])
app.include_router(chat_router, prefix="/chat", tags=["Chat"])
app.include_router(admin_router, prefix="/admin", tags=["Admin"])

@app.get("/")
def root():
    return {"message": "Backend çalışıyor!"}

@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)
