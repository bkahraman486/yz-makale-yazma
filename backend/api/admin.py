from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.article import Article
from models.user import User

# ❗️ prefix KALDIRILDI — sadece burası değişti!
router = APIRouter(tags=["Admin"])


# -----------------------------------------------------------
# 1) Bekleyen makaleleri listele
# -----------------------------------------------------------
@router.get("/pending-articles")
def get_pending_articles(db: Session = Depends(get_db)):

    articles = (
        db.query(Article)
        .filter(Article.status == "pending")
        .all()
    )

    result = []
    for a in articles:
        user = db.query(User).filter(User.id == a.user_id).first()

        result.append({
            "id": a.id,
            "title": a.title,
            "content": a.content,
            "sent_date": a.created_at.strftime("%Y-%m-%d %H:%M") if a.created_at else "",
            "user_id": user.id if user else None,
            "user_name": user.name if user else "Bilinmiyor",
            "user_photo": user.photo_url if user else None
        })

    return result


# -----------------------------------------------------------
# 2) Makale yayınla (status = published)
# -----------------------------------------------------------
@router.post("/publish/{article_id}")
def publish_article(article_id: int, db: Session = Depends(get_db)):

    article = db.query(Article).filter(Article.id == article_id).first()

    if not article:
        raise HTTPException(status_code=404, detail="Makale bulunamadı.")

    article.status = "published"
    db.commit()

    return {"message": "Makale başarıyla yayınlandı.", "article_id": article_id}


# -----------------------------------------------------------
# 3) Admin → Kullanıcıya mesaj gönder
# -----------------------------------------------------------
@router.post("/message/{user_id}")
def send_message(user_id: int, payload: dict, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="Kullanıcı bulunamadı.")

    print(f"Admin mesaj gönderdi → {user.name}: {payload.get('message')}")

    return {"message": "Mesaj gönderildi!"}
