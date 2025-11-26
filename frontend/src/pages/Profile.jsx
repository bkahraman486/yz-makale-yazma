import { useState, useEffect } from "react";
import "../styles/profile.css";

export default function Profile({ setPage, username, token, setUsername }) {
    // Profil state'leri
    const [fullName, setFullName] = useState(username || "");
    const [email, setEmail] = useState("");
    const [profileImg, setProfileImg] = useState(null);
    const [articleCount, setArticleCount] = useState(0);

    // İlk açıldığında demo veri
    useEffect(() => {
        setEmail("example@mail.com");
        setArticleCount(3);
    }, []);

    // Fotoğraf yükleme
    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => setProfileImg(reader.result);
        reader.readAsDataURL(file);
    };

    // ⭐ Kaydet butonu – BURASI ÇALIŞACAK
    const saveChanges = () => {
        // Kullanıcı adını uygulamanın ana state'ine gönder
        setUsername(fullName);

        alert("Profil güncellendi!");
    };

    return (
        <div className="profile-page">
            <div className="profile-card">
                <h2>Profil Bilgileri</h2>

                {/* PROFİL FOTO */}
                <div className="photo-section">
                    <img
                        src={profileImg || "https://via.placeholder.com/120"}
                        className="profile-photo"
                        alt="profil"
                    />

                    <label className="upload-btn">
                        Fotoğraf Yükle
                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handlePhotoUpload}
                        />
                    </label>
                </div>

                {/* AD SOYAD */}
                <div className="form-group">
                    <label>Ad Soyad</label>
                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                </div>

                {/* EMAIL */}
                <div className="form-group">
                    <label>E-posta</label>
                    <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                {/* ŞİFRELER (şimdilik sadece görsel) */}
                <div className="form-group">
                    <label>Yeni Şifre</label>
                    <input type="password" placeholder="Yeni şifre" />
                </div>

                <div className="form-group">
                    <label>Yeni Şifre (Tekrar)</label>
                    <input type="password" placeholder="Yeni şifre tekrar" />
                </div>

                {/* MAKALE SAYISI */}
                <p className="article-info">
                    Yayınlanan makale sayısı: <b>{articleCount}</b>
                </p>

                {/* ⭐ KAYDET BUTONU */}
                <button className="save-btn" onClick={saveChanges}>
                    Kaydet
                </button>

                {/* SOHBETE DÖN */}
                <button className="back-btn" onClick={() => setPage("chat")}>
                    ← Sohbete Dön
                </button>

                {/* ÇIKIŞ YAP */}
                <button className="logout-btn" onClick={() => setPage("login")}>
                    Çıkış Yap
                </button>
            </div>
        </div>
    );
}

