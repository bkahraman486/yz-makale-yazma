import { useState } from "react";
import "../styles/auth.css";

export default function Register({ setPage }) {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const register = async () => {
        try {
            const res = await fetch("http://localhost:8000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, name, password })
            });

            const data = await res.json();
            console.log("Backend cevabı:", data);

            if (res.ok && data.message === "Kayıt başarılı") {
                alert("Kayıt başarılı!");
                setPage("login");
            } else {
                alert(data.detail || "Kayıt başarısız!");
            }

        } catch (err) {
            console.error(err);
            alert("Backend'e bağlanılamıyor!");
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-box">

                <div className="auth-container">
                    <img src="/logo.svg" className="auth-logo" alt="logo" />
                    <h2 className="auth-title">Kayıt Ol</h2>
                </div>

                <input
                    type="text"
                    placeholder="Ad Soyad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="auth-input"
                />

                <input
                    type="text"
                    placeholder="E-posta"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="auth-input"
                />

                <input
                    type="password"
                    placeholder="Şifre"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="auth-input"
                />

                <button className="auth-btn" onClick={register}>
                    Hesap Oluştur
                </button>

                <p className="switch-text">
                    Zaten hesabın var mı?
                    <span onClick={() => setPage("login")}> Giriş Yap</span>
                </p>
            </div>
        </div>
    );
}
