import yahooFinance from 'yahoo-finance2';
import { generateMockHistory } from './mockData.js';

export async function fetchStockHistory(symbol, lookbackDays = 120) {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - lookbackDays);
  
  try {
    const yahooSymbol = `${symbol}.NS`;
    const queryOptions = {
      period1: from,
      period2: to,
      interval: '1d'
    };
    
    const result = await yahooFinance.historical(yahooSymbol, queryOptions);
    
    return result
      .map((row) => ({
        date: row.date.toISOString().split('T')[0],
        open: Number(row.open),
        high: Number(row.high),
        low: Number(row.low),
        close: Number(row.close),
        volume: Number(row.volume || 0)
      }))
      .filter((item) => item.date && Number.isFinite(item.close))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  } catch (error) {
    console.log(`Yahoo Finance API failed for ${symbol}.NS, using mock data:`, error.message);
    return generateMockHistory(symbol, lookbackDays);
  }
}
