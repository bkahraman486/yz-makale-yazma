export default function ChatHeader({ username }) {
  return (
    <div className="chat-header">
      <div>
        <h2 className="chat-header-title">
          Hoş geldin, {username || "kullanıcı"} 🌟
        </h2>
        <p className="chat-header-subtitle">
          Fikirlerini paylaş, ben senin için geliştireyim.
        </p>
      </div>
    </div>
  );
}
