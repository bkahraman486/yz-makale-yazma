
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api import auth, chat            # ESAS ROUTER'LAR
from routers import admin             # ⭐ ADMIN ROUTER

from database import Base, engine

# MODELLER
from models.chat_session import ChatSession
from models.chat_message import ChatMessage
from models.article import Article     # ⭐ EKLENDİ — ÇOK ÖNEMLİ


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

# ROUTER'LARI TANIT
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])   # ⭐ ADMIN BURADA AKTİF

@app.get("/")
def root():
    return {"message": "Backend çalışıyor!"}

@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)
