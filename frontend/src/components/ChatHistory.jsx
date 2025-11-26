import React, { useEffect, useState } from "react";

export default function ChatHistory({ userId, refresh, onSelectSession }) {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        if (!userId) return;

        fetch(`http://127.0.0.1:8000/chat/list/${userId}`)
            .then((res) => res.json())
            .then((data) => setSessions(data))
            .catch((err) => console.error("Session list error:", err));
    }, [userId, refresh]);

    return (
        <div className="history-box">
            <h3>Geçmiş Sohbetler</h3>

            {sessions.length === 0 && (
                <p className="empty-history">Hiç sohbet yok.</p>
            )}

            {sessions.map((s) => (
                <div
                    key={s.id}
                    className="history-item"
                    onClick={() => onSelectSession(s.id)}
                >
                    <p className="history-title">{s.title}</p>
                </div>
            ))}
        </div>
    );
}
