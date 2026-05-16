# Stock Market Analyser Agent

This repository contains a stock market analyzer agent that loads historical data from National Stock Exchange (NSE) endpoints and analyzes the top 20 NSE stocks for breakout, bullish, and bearish signals.

## Project structure

- `server/` - Express backend that fetches NSE historical data and computes stock signals
- `client/` - React + Vite frontend that displays the analysis as a web app

## How to run

1. Install dependencies at the repository root:

   ```bash
   npm install
   ```

2. Start the backend server:

   ```bash
   npm run start:server
   ```

3. In a separate terminal, start the frontend app:

   ```bash
   npm run start:client
   ```

4. Open the web app at `http://localhost:5173`

## Notes

- The backend uses NSE historical endpoints to retrieve past stock data.
- The analyzer computes breakout, bullish, and bearish signals using moving averages, momentum, RSI, and historical highs.
- The app currently focuses on the top 20 NSE symbols and renders each stock with a sparkline and signal scores.

## Backend API

- `GET /api/stocks` - returns analysis for the top 20 symbols
- `GET /api/stocks/:symbol/history` - returns recent historical price data for a symbol

## Frontend

The frontend displays each stock card with:

- breakout score
- bullish score
- bearish score
- last close price
- RSI and volatility
- simple price sparkline
