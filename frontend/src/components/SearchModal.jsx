export default function SearchModal({
  searchTerm,
  setSearchTerm,
  conversations,
  close,
  openConversation,
}) {
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>Geçmiş Sohbetlerde Ara</h3>
        <input
          type="text"
          placeholder="Anahtar kelime yaz..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="modal-input"
        />
        <div className="modal-list">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className="modal-item"
              onClick={() => {
                openConversation(conv.id);
                close();
              }}
            >
              <div className="modal-item-title">{conv.title}</div>
              <div className="modal-item-preview">{conv.preview}</div>
            </div>
          ))}
          {conversations.length === 0 && (
            <p className="modal-empty">Aramaya uygun sohbet bulunamadı.</p>
          )}
        </div>
        <button className="modal-close-btn" onClick={close}>
          Kapat
        </button>
      </div>
    </div>
  );
}
