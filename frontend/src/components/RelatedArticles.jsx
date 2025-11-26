import "../styles/relatedArticles.css";

export default function RelatedArticles({ baseText }) {
    const dummySuggestions = [
        { title: "2025 Tekstil Trend Analizi", preview: "Yeni nesil kumaş teknolojileri..." },
        { title: "Gıda Güvenliği Kodları", preview: "ISO 22000 standartları..." },
        { title: "Yapay Zeka ile Üretim Otomasyonu", preview: "AI destekli üretim hatları..." }
    ];

    return (
        <div className="related-panel">
            <h3>🔮 Benzer Makale Önerileri</h3>

            {dummySuggestions.map((a, i) => (
                <div key={i} className="related-card">
                    <h4>{a.title}</h4>
                    <p>{a.preview}</p>

                    <div className="related-actions">
                        <button className="read-btn">Oku</button>
                        <button className="copy-btn">Kopyala</button>
                    </div>
                </div>
            ))}
        </div>
    );
}
