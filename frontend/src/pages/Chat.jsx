import { useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/chat.css";
import ArticleEditor from "./ArticleEditor";
import ChatHistory from "../components/ChatHistory";

export default function Chat({ username, setPage, isAdmin }) {
    const userId = 1;

    // --- SIDEBAR İÇİN GEREKLİ FONKSİYONLAR ---
    const openArticles = () => setPage("articles");
    const openSearch = () => setPage("search");

    // --- STATE ---
    const [sessionId, setSessionId] = useState(null);
    const [messages, setMessages] = useState([
        { sender: "ai", text: "Bugün ne üzerine makale yazmak istersiniz?" }
    ]);
    const [input, setInput] = useState("");
    const [refreshHistory, setRefreshHistory] = useState(false);

    const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
    const [editingArticle, setEditingArticle] = useState(null);

    if (editingArticle) {
        return <ArticleEditor article={editingArticle} onBack={() => setEditingArticle(null)} />;
    }

    const startNewChat = async () => {
        try {
            const res = await fetch("http://127.0.0.1:8000/chat/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: userId,
                    title: "Yeni Sohbet"
                })
            });

            const data = await res.json();
            setSessionId(data.id);

            setMessages([
                {
                    sender: "ai",
                    text: "Yeni bir sohbete başladık! 😊 Ne üzerinde çalışmak istersin?"
                }
            ]);

            setRefreshHistory(prev => !prev);
        } catch {
            alert("Yeni sohbet başlatılamadı!");
        }
    };

    const sendMessage = async () => {
        if (!input.trim()) return;

        let currentSessionId = sessionId;

        if (!currentSessionId) {
            const res = await fetch("http://127.0.0.1:8000/chat/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: userId,
                    title: "Yeni Sohbet"
                })
            });

            const data = await res.json();
            currentSessionId = data.id;
            setSessionId(data.id);
            setRefreshHistory(prev => !prev);
        }

        const userText = input;
        const userMsg = { sender: "user", text: userText };

        const aiText =
            "Bu bir örnek makaledir. Gerçek AI entegrasyonu daha sonra eklenecektir.";
        const aiMsg = {
            sender: "ai",
            type: "article",
            content: aiText
        };

        setMessages(prev => [...prev, userMsg, aiMsg]);
        setInput("");

        await fetch("http://127.0.0.1:8000/chat/message", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_id: currentSessionId,
                role: "user",
                content: userText
            })
        });

        await fetch("http://127.0.0.1:8000/chat/message", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_id: currentSessionId,
                role: "ai",
                content: aiText
            })
        });

        setRefreshHistory(prev => !prev);
    };

    const loadSession = async (id) => {
        const res = await fetch(`http://127.0.0.1:8000/chat/detail/${id}`);
        const data = await res.json();

        setSessionId(data.id);

        const loadedMessages = data.messages.map(m => ({
            sender: m.role === "user" ? "user" : "ai",
            text: m.content
        }));

        setMessages(loadedMessages);
    };

    return (
        <div className="chat-layout">

            {/* SIDEBAR */}
            <Sidebar
                onOpenArticles={openArticles}
                onOpenSearch={openSearch}
            />

            {/* SOL PANEL */}
            <div className="left-panel">
                <button className="btn-new-chat" onClick={startNewChat}>
                    + Yeni Sohbet
                </button>

                <ChatHistory
                    userId={userId}
                    refresh={refreshHistory}
                    onSelectSession={loadSession}
                />
            </div>

            {/* CHAT ALANI */}
            <div className="chat-area">
                <div className="chat-header">
                    <h2>Hoş geldin, {username || "Kullanıcı"} 👋</h2>
                </div>

                <div className="messages-container">
                    {messages.map((msg, index) => {
                        if (msg.type === "article") {
                            return (
                                <div key={index} className="article-card-chat">
                                    <div>{msg.content}</div>

                                    <div className="article-card-buttons">
                                        <button
                                            className="article-btn"
                                            onClick={() => setEditingArticle(msg)}
                                        >
                                            Düzenle
                                        </button>

                                        <button className="article-btn">Başlık Öner</button>
                                        <button className="article-btn">PDF İndir</button>
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <div
                                key={index}
                                className={`message ${
                                    msg.sender === "user" ? "user-msg" : "ai-msg"
                                }`}
                            >
                                {msg.text}
                            </div>
                        );
                    })}
                </div>

                <div className="input-area">
                    <input
                        type="text"
                        placeholder="Mesajını yaz..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    />
                    <button className="send-btn" onClick={sendMessage}>
                        Gönder
                    </button>
                </div>
            </div>

            {/* AVATAR */}
            <div
                className="floating-avatar"
                onClick={() => setAvatarMenuOpen(prev => !prev)}
            >
                👤
            </div>

            {avatarMenuOpen && (
                <div className="avatar-popup">
                    <p className="popup-item" onClick={() => setPage("profile")}>
                        👤 Profil
                    </p>

                    {isAdmin && (
                        <p className="popup-item" onClick={() => setPage("admin")}>
                            🛠️ Admin Paneli
                        </p>
                    )}

                    <p className="popup-item" onClick={() => window.location.reload()}>
                        🚪 Çıkış Yap
                    </p>
                </div>
            )}

        </div>
    );
}
