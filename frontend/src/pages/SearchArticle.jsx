export default function SearchArticle({ setPage }) {
    return (
        <div style={{ padding: 40 }}>
            <h2>Makale Ara</h2>
            <p>Konulara göre makale arama burada olacak.</p>

            <button onClick={() => setPage("chat")}>Geri Dön</button>
        </div>
    );
}
