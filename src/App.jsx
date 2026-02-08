import React, { useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('fr');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function doSearch(e) {
    e && e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const url = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
        query
      )}&format=json&origin=*`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setResults(data.query?.search || []);
    } catch (err) {
      setError(err.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App" style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h1>Recherche Wikipédia</h1>

      <form onSubmit={doSearch} style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', marginBottom: 8 }}>
          Langue:
          <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="de">Deutsch</option>
            <option value="es">Español</option>
          </select>
        </label>

        <input
          type="text"
          placeholder="Tapez un terme à rechercher..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: '60%', padding: '8px', marginRight: 8 }}
        />
        <button type="submit" style={{ padding: '8px 12px' }} disabled={loading}>
          {loading ? 'Recherche…' : 'Rechercher'}
        </button>
      </form>

      {error && (
        <div style={{ color: 'crimson', marginBottom: 12 }}>Erreur: {error}</div>
      )}

      <div>
        {results.length === 0 && !loading && <div>Aucun résultat.</div>}

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {results.map((r) => (
            <li key={r.pageid} style={{ marginBottom: 16, borderBottom: '1px solid #eee', paddingBottom: 8 }}>
              <a
                href={`https://${lang}.wikipedia.org/wiki/${encodeURIComponent(r.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 16, fontWeight: 600, color: '#0366d6' }}
              >
                {r.title}
              </a>
              <div style={{ color: '#333' }} dangerouslySetInnerHTML={{ __html: r.snippet + '...' }} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
