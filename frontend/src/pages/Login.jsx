import { useState } from "react";
import "../styles/auth.css";

export default function Login({ setPage, setToken, setUsername, setIsAdmin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        const res = await fetch("http://127.0.0.1:8000/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.access_token) {
            setToken(data.access_token);
            setUsername(data.username);

            // ⭐ ADMIN KONTROLÜ EKLENDİ
            setIsAdmin(data.is_admin === true);

            setPage("chat");
        } else {
            alert("Giriş başarısız!");
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-box">
                {/* Logo ve Başlık */}
                <div className="auth-container">
                    <img src="/logo.svg" className="auth-logo" alt="logo" />
                    <h2 className="auth-title">Hoş Geldin</h2>
                </div>

                {/* Form */}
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

                <button className="auth-btn" onClick={login}>
                    Giriş Yap
                </button>

                <p className="switch-text">
                    Hesabın yok mu?
                    <span onClick={() => setPage("register")}> Kayıt Ol</span>
                </p>
            </div>
        </div>
    );
}
