export default function Articles({ setPage }) {
    return (
        <div style={{ padding: 40 }}>
            <h2>Yayınlanan Makaleler</h2>
            <p>Bu sayfada tüm kullanıcıların paylaştığı makaleler listelenecek.</p>

            <button onClick={() => setPage("chat")}>Geri Dön</button>
        </div>
    );
}
