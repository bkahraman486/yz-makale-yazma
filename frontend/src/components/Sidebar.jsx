import { useState, useEffect } from "react";
import "../styles/sidebar.css";

export default function Sidebar({ onOpenArticles, onOpenSearch }) {
    const [open, setOpen] = useState(false);

    // ⭐ Sayfa değişince sidebar otomatik kapanır
    useEffect(() => {
        setOpen(false);
    }, [onOpenArticles, onOpenSearch]);

    return (
        <div className="sidebar-wrapper">
            <div className="hamburger" onClick={() => setOpen(!open)}>
                ☰
            </div>

            {open && (
                <div className="sidebar-menu">
                    <button onClick={onOpenArticles}>📄 Yayınlanan Makaleler</button>
                    <button onClick={onOpenSearch}>🔍 Makale Ara</button>
                </div>
            )}
        </div>
    );
}
