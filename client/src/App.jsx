import { useEffect, useState } from 'react';
import StockCard from './components/StockCard.jsx';

function App() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('/api/stocks');
        if (!response.ok) throw new Error('Unable to load stock analysis');
        const data = await response.json();
        setStocks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Stock Market Analyzer Agent</p>
          <h1>Top 20 NSE Stocks</h1>
          <p>Realtime analysis for breakout, bullish, and bearish momentum using NSE historical data.</p>
        </div>
      </header>

      {loading && <div className="status-message">Loading analysis...</div>}
      {error && <div className="status-message status-error">{error}</div>}

      {!loading && !error && (
        <section className="grid">
          {stocks.map((stock) => (
            <StockCard key={stock.symbol} stock={stock} />
          ))}
        </section>
      )}
    </div>
  );
}

export default App;
