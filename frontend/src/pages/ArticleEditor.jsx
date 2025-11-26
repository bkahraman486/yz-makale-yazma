import "../styles/articleEditor.css";
import RelatedArticles from "../components/RelatedArticles";
import jsPDF from "jspdf";

export default function ArticleEditor({ article, onBack }) {

    const downloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text(article.title || "Başlıksız Makale", 10, 20);
        doc.setFontSize(12);
        doc.text(article.content, 10, 40);
        doc.save("makale.pdf");
    };

    return (
        <div className="editor-layout">

            {/* ÜST BAR */}
            <div className="editor-header">
                <button className="back-btn" onClick={onBack}>← Geri</button>
                <h2>Makale Düzenleme</h2>
                <button className="publish-btn">Yayına Gönder</button>
            </div>

            <div className="editor-content">

                {/* SOL PANEL */}
                <div className="editor-left">
                    <h3>Makale Bilgileri</h3>

                    <p><strong>Yazar:</strong> Çalışan Adı</p>
                    <p><strong>Tarih:</strong> {new Date().toLocaleDateString()}</p>
                    <p><strong>Kelime Sayısı:</strong> {article.content.split(" ").length}</p>
                    <p><strong>Kategori:</strong> Belirtilmedi</p>
                </div>

                {/* SAĞ PANEL */}
                <div className="editor-right">

                    <div className="article-card-modern">

                        <div className="article-header-gradient">
                            📄 Makale Başlığı
                        </div>

                        <textarea
                            defaultValue={article.title || ""}
                            className="title-input"
                            placeholder="Makale başlığını gir..."
                        />

                        <textarea
                            defaultValue={article.content}
                            className="content-input"
                            placeholder="Makale içeriği..."
                        />

                        <div className="editor-buttons">
                            <button className="ai-btn">Başlık Öner</button>
                            <button className="pdf-btn" onClick={downloadPDF}>PDF İndir</button>
                            <button className="save-btn">Kaydet</button>
                        </div>
                    </div>

                    {/* BENZER MAKALE ÖNERİLERİ */}
                    <RelatedArticles baseText={article.content} />

                </div>
            </div>
        </div>
    );
}
