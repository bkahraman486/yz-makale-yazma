from fastapi import APIRouter

router = APIRouter(prefix="/admin", tags=["Admin"])

# --- TEST DATA (Model olmadığı için) ---
TEST_PENDING_ARTICLES = [
    {
        "id": 1,
        "title": "Yapay Zeka Trendleri",
        "content": "Bu sadece test amaçlı bir makaledir.",
        "sent_date": "2025-11-26 20:00",
        "user_id": 101,
        "user_name": "Test Kullanıcı",
        "user_photo": "https://via.placeholder.com/80"
    },
    {
        "id": 2,
        "title": "Gıda Sektöründe Dijitalleşme",
        "content": "Bu bir örnek makaledir.",
        "sent_date": "2025-11-27 15:30",
        "user_id": 102,
        "user_name": "Emre Demir",
        "user_photo": "https://via.placeholder.com/80"
    }
]

# -----------------------------------------------------------
# 1) Admin’e bekleyen makaleleri listele
# -----------------------------------------------------------
@router.get("/pending-articles")
def get_pending_articles():
    return TEST_PENDING_ARTICLES


# -----------------------------------------------------------
# 2) Yayınla (ŞU AN SADECE TEST MESAJI DÖNER)
# -----------------------------------------------------------
@router.post("/publish/{article_id}")
def publish_article(article_id: int):
    print("Yayınlanan makale:", article_id)
    return {"message": "Makale yayınlandı! (TEST modunda)"}


# -----------------------------------------------------------
# 3) Kullanıcıya mesaj gönder (ŞU AN SADECE LOG YAZAR)
# -----------------------------------------------------------
@router.post("/message/{user_id}")
def send_message(user_id: int, message: dict):
    print(f"Mesaj gönderildi → User {user_id}: {message['message']}")
    return {"message": "Mesaj gönderildi! (TEST modunda)"}
