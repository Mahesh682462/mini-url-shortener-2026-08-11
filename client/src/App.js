import React, { useState } from 'react';

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const shortenUrl = async () => {
    setError('');
    setShortenedUrl('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to shorten URL');
      }
      setShortenedUrl(data.shortUrl);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortenedUrl);
    alert('Copied to clipboard!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>URL Shortener</h1>
      <input
        type="text"
        placeholder="Enter your long URL here"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        style={{ width: '80%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
      />
      <button onClick={shortenUrl} disabled={loading}
        style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {loading ? 'Shortening...' : 'Shorten'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {shortenedUrl && (
        <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <p>Shortened URL:</p>
          <a href={shortenedUrl} target="_blank" rel="noopener noreferrer"
             style={{ color: '#007bff', textDecoration: 'none', marginRight: '10px' }}>
            {shortenedUrl}
          </a>
          <button onClick={copyToClipboard}
            style={{ padding: '8px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Copy
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
