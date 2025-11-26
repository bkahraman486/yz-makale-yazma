import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import Articles from "./pages/Articles";
import SearchArticle from "./pages/SearchArticle";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";

export default function App() {
    const [page, setPage] = useState("login");
    const [token, setToken] = useState(null);
    const [username, setUsername] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);   // ⭐ ADMIN STATE

    const renderPage = () => {
        switch (page) {
            case "login":
                return (
                    <Login
                        setPage={setPage}
                        setToken={setToken}
                        setUsername={setUsername}
                        setIsAdmin={setIsAdmin}
                    />
                );

            case "register":
                return <Register setPage={setPage} />;

            case "chat":
                return (
                    <Chat
                        setPage={setPage}
                        token={token}
                        username={username}
                        isAdmin={isAdmin}
                    />
                );

            case "articles":
                return <Articles setPage={setPage} />;

            case "search":
                return <SearchArticle setPage={setPage} />;

            case "profile":
                return (
                    <Profile
                        setPage={setPage}
                        token={token}
                        username={username}
                        setUsername={setUsername}
                    />
                );

            case "admin":
                return (
                    <AdminPanel
                        setPage={setPage}
                        token={token}
                        username={username}
                        isAdmin={isAdmin}         // ⭐ BURASI ÇOK ÖNEMLİ
                    />
                );

            default:
                return <Login setPage={setPage} />;
        }
    };

    return <div>{renderPage()}</div>;
}
