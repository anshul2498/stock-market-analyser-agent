import { analyzeStock } from './model/stockModel.js';
import topStocks from './data/topStocks.js';
import { fetchStockHistory } from './nseService.js';

export async function analyzeStocks() {
  const results = await Promise.all(
    topStocks.map(async (stock) => {
      const history = await fetchStockHistory(stock.symbol, 120);
      if (!history.length) {
        return {
          symbol: stock.symbol,
          name: stock.name,
          error: 'Unable to load historical data from Yahoo Finance',
          analysis: null,
          history: []
        };
      }
      const analysis = analyzeStock(history);
      return {
        symbol: stock.symbol,
        name: stock.name,
        analysis,
        history: history.slice(-30)
      };
    })
  );
  return results;
}
