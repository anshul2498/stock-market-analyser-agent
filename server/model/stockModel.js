function calculateSMA(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function calculateRSI(values, period = 14) {
  if (values.length < period + 1) return 50;
  let gains = 0;
  let losses = 0;
  for (let i = values.length - period; i < values.length; i += 1) {
    const delta = values[i] - values[i - 1];
    if (delta > 0) gains += delta;
    else losses -= delta;
  }
  if (!gains && !losses) return 50;
  const avgGain = gains / period;
  const avgLoss = losses / period || 1;
  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

function calculateATR(history, period = 14) {
  if (history.length < period + 1) return 0;
  const trs = [];
  for (let i = history.length - period; i < history.length; i += 1) {
    const current = history[i];
    const previous = history[i - 1];
    const trueHigh = Math.max(current.high, previous.close);
    const trueLow = Math.min(current.low, previous.close);
    trs.push(trueHigh - trueLow);
  }
  return calculateSMA(trs);
}

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function normalize(value, reference) {
  if (!reference) return 0;
  return clamp(Math.abs(value / reference));
}

export function analyzeStock(history) {
  const closeValues = history.map((row) => row.close);
  const highValues = history.map((row) => row.high);
  const lowValues = history.map((row) => row.low);
  const length = history.length;

  if (length < 30) {
    return {
      breakoutScore: 0,
      bullishScore: 0,
      bearishScore: 0,
      breakout: false,
      bullish: false,
      bearish: false,
      reason: 'Insufficient data'
    };
  }

  const lastClose = closeValues[length - 1];
  const sma20 = calculateSMA(closeValues.slice(-20));
  const sma50 = calculateSMA(closeValues.slice(-50));
  const sma100 = calculateSMA(closeValues.slice(-100));
  const recentHigh20 = Math.max(...highValues.slice(-20));
  const recentLow20 = Math.min(...lowValues.slice(-20));
  const momentum = (lastClose - closeValues[length - 5]) / (closeValues[length - 5] || lastClose);
  const rsi = calculateRSI(closeValues, 14);
  const atr = calculateATR(history, 14);
  const volatility = atr / (lastClose || 1);

  const breakoutSignal = clamp((lastClose - recentHigh20) / (recentHigh20 || lastClose) * 4 + momentum * 1.8 + (sma20 > sma50 ? 0.18 : 0));
  const trendScore = clamp(((sma20 - sma50) / (sma50 || lastClose)) * 2 + ((sma50 - sma100) / (sma100 || lastClose)) * 1.5 + momentum * 1.2);
  const bullishSignal = clamp(trendScore + (rsi < 70 ? 0.18 : 0) + (lastClose > sma20 ? 0.12 : 0));
  const bearishSignal = clamp(-trendScore + (rsi > 30 ? 0.12 : 0) + (lastClose < sma20 ? 0.18 : 0));

  const breakout = breakoutSignal > 0.55;
  const bearish = bearishSignal > 0.5;
  const bullish = bullishSignal > 0.5 && !bearish;

  let reason = 'Neutral trend';
  if (breakout) reason = 'Recent high breakout momentum';
  else if (bullish) reason = 'Uptrend confirmed by moving averages';
  else if (bearish) reason = 'Downtrend with weakening momentum';

  return {
    breakoutScore: Number(breakoutSignal.toFixed(2)),
    bullishScore: Number(bullishSignal.toFixed(2)),
    bearishScore: Number(bearishSignal.toFixed(2)),
    breakout,
    bullish,
    bearish,
    lastClose: Number(lastClose.toFixed(2)),
    sma20: Number(sma20.toFixed(2)),
    sma50: Number(sma50.toFixed(2)),
    sma100: Number(sma100.toFixed(2)),
    rsi: Number(rsi.toFixed(1)),
    atr: Number(atr.toFixed(2)),
    volatility: Number(volatility.toFixed(3)),
    reason
  };
}
