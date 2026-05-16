export function generateMockHistory(symbol, days = 120) {
  const history = [];
  const now = new Date();
  let basePrice = 100 + Math.random() * 5000;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const volatility = 0.02 + Math.random() * 0.04;
    const dailyReturn = (Math.random() - 0.45) * volatility;
    basePrice = basePrice * (1 + dailyReturn);
    
    const open = basePrice;
    const close = basePrice * (1 + (Math.random() - 0.5) * 0.02);
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    const volume = Math.floor(Math.random() * 10000000 + 1000000);
    
    history.push({
      date: date.toISOString().split('T')[0],
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume
    });
  }
  
  return history;
}
