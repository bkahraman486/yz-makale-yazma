export default function FileUploadBox() {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    alert(
      `${file.name} yüklendi. Backend entegrasyonunda bu dosyadan otomatik özet çıkaracağız. 📄✨`
    );
  };

  return (
    <div className="upload-box">
      <p className="upload-text">
        PDF, Word veya metin dosyası yükleyip içeriğini özetletebilirsin.
      </p>
      <label className="upload-btn">
        Belge Seç
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleChange}
          style={{ display: "none" }}
        />
      </label>
    </div>
  );
}
