import { useState, useEffect } from "react";
import "../styles/admin.css";

export default function AdminPanel({ setPage }) {

    const [articles, setArticles] = useState([]);
    const [selectedArticle, setSelectedArticle] = useState(null);

    // Admin'e gelen tüm makaleleri çek
    useEffect(() => {
        fetch("http://127.0.0.1:8000/admin/pending-articles")
            .then((res) => res.json())
            .then((data) => setArticles(data))
            .catch(() => alert("Makale listesi yüklenemedi!"));
    }, []);

    // Yayınlama
    const publishArticle = (articleId) => {
        fetch(`http://127.0.0.1:8000/admin/publish/${articleId}`, {
            method: "POST"
        });
        alert("Makale yayınlandı! 🎉");
    };

    // Beğeni
    const likeArticle = () => {
        alert("Makale beğenildi ❤️");
    };

    // Kullanıcıya mesaj
    const sendMessage = (userId) => {
        const message = prompt("Kullanıcıya mesaj yaz:");
        if (!message) return;

        fetch(`http://127.0.0.1:8000/admin/message/${userId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        alert("Mesaj gönderildi!");
    };

    return (
        <div className="admin-wrapper">
            <div className="admin-page">

                {/* SOL PANEL */}
                <div className="admin-left">
                    <h2 className="admin-title">📨 Gelen Makaleler</h2>

                    <div className="admin-list">

                        {articles.length === 0 && (
                            <p className="empty-text">Bekleyen makale yok.</p>
                        )}

                        {articles.map((item) => (
                            <div
                                key={item.id}
                                className={`admin-list-item ${
                                    selectedArticle?.id === item.id ? "active" : ""
                                }`}
                                onClick={() => setSelectedArticle(item)}
                            >
                                <img
                                    src={item.user_photo || "/default-avatar.png"}
                                    className="admin-user-photo"
                                    alt="pp"
                                />
                                <div className="admin-user-info">
                                    <b>{item.user_name}</b>
                                    <span className="admin-date">{item.sent_date}</span>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>

                {/* SAĞ PANEL */}
                <div className="admin-right">

                    {!selectedArticle ? (
                        <div className="admin-empty-detail">
                            <p>Bir makaleye tıklayın 👈</p>
                        </div>
                    ) : (
                        <div className="admin-article-box">
                            <h2 className="article-title">{selectedArticle.title}</h2>

                            <div className="article-content-box">
                                <p className="admin-article-content">
                                    {selectedArticle.content}
                                </p>
                            </div>

                            <div className="admin-buttons">
                                <button
                                    className="admin-btn like"
                                    onClick={() => likeArticle(selectedArticle.id)}
                                >
                                    ❤️ Beğen
                                </button>

                                <button
                                    className="admin-btn publish"
                                    onClick={() => publishArticle(selectedArticle.id)}
                                >
                                    📢 Yayınla
                                </button>

                                <button
                                    className="admin-btn message"
                                    onClick={() => sendMessage(selectedArticle.user_id)}
                                >
                                    ✉️ Mesaj Gönder
                                </button>
                            </div>
                        </div>
                    )}

                    <button className="back-btn" onClick={() => setPage("chat")}>
                        ← Sohbete Dön
                    </button>

                </div>
            </div>
        </div>
    );
}
