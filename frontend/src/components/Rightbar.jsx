import FileUploadBox from "./FileUploadBox";

export default function Rightbar({
  onNewChat,
  conversations,
  openConversation,
  openSearch,
}) {
  return (
    <div className="rightbar">
      <div className="rightbar-inner">
        <button className="rightbar-newchat-btn" onClick={onNewChat}>
          + Yeni Sohbet
        </button>

        <button className="rightbar-search-btn" onClick={openSearch}>
          Geçmiş Sohbetlerde Ara
        </button>

        <h4 className="rightbar-title">Geçmiş Sohbetler</h4>
        <div className="rightbar-list">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className="rightbar-conv-item"
              onClick={() => openConversation(conv.id)}
            >
              <div className="rightbar-conv-title">{conv.title}</div>
              <div className="rightbar-conv-preview">{conv.preview}</div>
            </div>
          ))}
        </div>

        <h4 className="rightbar-title">Belge Yükle & Özetle</h4>
        <FileUploadBox />
      </div>
    </div>
  );
}
