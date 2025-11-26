export default function ChatBubble({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div className={`chat-bubble-row ${isUser ? "right" : "left"}`}>
      <div className={`chat-bubble ${isUser ? "user" : "ai"}`}>
        {text}
      </div>
    </div>
  );
}
