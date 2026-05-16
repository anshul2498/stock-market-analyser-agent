function StockCard({ stock }) {
  const analysis = stock.analysis;
  const healthLabel = analysis?.bullish ? 'Bullish' : analysis?.bearish ? 'Bearish' : 'Neutral';
  const healthClass = analysis?.bullish ? 'pill bullish' : analysis?.bearish ? 'pill bearish' : 'pill neutral';
  const values = stock.history?.map((item) => item.close) ?? [];

  const sparklinePath = () => {
    if (!values.length) return null;
    const width = 200;
    const height = 60;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    return values
      .map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - ((value - min) / range) * height;
        return `${index === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ');
  };

  return (
    <article className="card">
      <div className="card-header">
        <div>
          <p className="symbol">{stock.symbol}</p>
          <p className="company">{stock.name}</p>
        </div>
        <span className={healthClass}>{healthLabel}</span>
      </div>
      {analysis ? (
        <div className="analysis-block">
          <div className="score-grid">
            <div>
              <strong>Breakout</strong>
              <span>{analysis.breakoutScore}</span>
            </div>
            <div>
              <strong>Bullish</strong>
              <span>{analysis.bullishScore}</span>
            </div>
            <div>
              <strong>Bearish</strong>
              <span>{analysis.bearishScore}</span>
            </div>
          </div>
          <div className="stats-row">
            <div>
              <small>Close</small>
              <strong>₹{analysis.lastClose}</strong>
            </div>
            <div>
              <small>RSI</small>
              <strong>{analysis.rsi}</strong>
            </div>
            <div>
              <small>Vol</small>
              <strong>{analysis.volatility}</strong>
            </div>
          </div>
          <div className="sparkline">
            <svg viewBox="0 0 200 60" aria-label="Price sparkline">
              <path d={sparklinePath()} fill="none" stroke="#22c55e" strokeWidth="2" />
            </svg>
          </div>
          <p className="reason">{analysis.reason}</p>
        </div>
      ) : (
        <div className="analysis-block">
          <p className="status-error">Historical data unavailable.</p>
        </div>
      )}
    </article>
  );
}

export default StockCard;
