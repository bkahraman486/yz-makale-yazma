from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.user import User
from schemas.user import UserCreate, UserLogin
from core.security import create_access_token
from passlib.context import CryptContext

router = APIRouter()

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")


# -----------------------------------------------------------
# Şifre Hash Fonksiyonları
# -----------------------------------------------------------
def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


# -----------------------------------------------------------
# REGISTER (Kayıt Ol)
# -----------------------------------------------------------
@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):

    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Bu email zaten kayıtlı.")

    new_user = User(
        name=user.name,
        email=user.email,
        password_hash=hash_password(user.password),
        is_admin=False          # ⭐ Yeni kayıt olan normal kullanıcıdır
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Kayıt başarılı",
        "user": {
            "id": new_user.id,
            "name": new_user.name,
            "email": new_user.email,
            "is_admin": new_user.is_admin     # ⭐ ADMIN BİLGİSİ EKLENDİ
        }
    }


# -----------------------------------------------------------
# LOGIN (Giriş Yap)
# -----------------------------------------------------------
@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):

    db_user = db.query(User).filter(User.email == user.email).first()

    if not db_user:
        raise HTTPException(status_code=404, detail="Kullanıcı bulunamadı.")

    if not verify_password(user.password, db_user.password_hash):
        raise HTTPException(status_code=400, detail="Şifre hatalı.")

    token = create_access_token({"sub": str(db_user.id)})

    # ⭐ BURAYA ADMIN BİLGİSİ EKLENDİ  
    return {
        "message": "Giriş başarılı",
        "access_token": token,
        "token_type": "bearer",
        "is_admin": db_user.is_admin,           # ⭐ EKLENDİ
        "user": {
            "id": db_user.id,
            "name": db_user.name,
            "email": db_user.email
        }
    }
