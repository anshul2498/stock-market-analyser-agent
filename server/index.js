import express from 'express';
import cors from 'cors';
import { analyzeStocks } from './stockAnalyzer.js';
import topStocks from './data/topStocks.js';
import { fetchStockHistory } from './nseService.js';

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 4000;

app.get('/api/top-stocks', (req, res) => {
  res.json(topStocks);
});

app.get('/api/stocks', async (req, res) => {
  try {
    const results = await analyzeStocks();
    res.json(results);
  } catch (error) {
    console.error('Error analyzing stocks:', error);
    res.status(500).json({ error: 'Failed to analyze stocks' });
  }
});

app.get('/api/stocks/:symbol/history', async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const match = topStocks.find((stock) => stock.symbol === symbol);
    if (!match) {
      return res.status(404).json({ error: 'Symbol not found' });
    }
    const data = await fetchStockHistory(symbol, 120);
    res.json(data);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to load history' });
  }
});

app.listen(PORT, () => {
  console.log(`Stock analyzer agent backend running at http://localhost:${PORT}`);
});
