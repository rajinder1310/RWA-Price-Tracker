const express = require('express');
const router = express.Router();

// in-memory price state
let currentPrice = null;
let previousPrice = null;
let lastFetchedAt = 0;
let initialPrice = null;
let priceHistory = [];
let dayChangePercent = 0;

const CACHE_TTL = 6000; // refresh every 6s

// pulls current ETH/USD from kraken (free, no auth needed)
async function getEthPriceFromKraken() {
  try {
    const res = await fetch('https://api.kraken.com/0/public/Ticker?pair=ETHUSD');
    const data = await res.json();
    const price = parseFloat(data.result.XETHZUSD.c[0]);
    return price;
  } catch (err) {
    console.error('kraken fetch failed:', err.message);
    return 2064.0; // fallback if api is down
  }
}

// adds a small random fluctuation to the price (between -2% and +2%)
function applyFluctuation(price) {
  const change = (Math.random() * 4 - 2) / 100;
  return parseFloat((price * (1 + change)).toFixed(2));
}

// simulates a realistic 24h change value that drifts slowly
// keeps it clamped to ±5% so it doesn't look crazy
function updateDayChange() {
  const drift = (Math.random() * 0.4) - 0.2;
  dayChangePercent = Math.max(-5, Math.min(5, dayChangePercent + drift));
  return parseFloat(dayChangePercent.toFixed(2));
}

// GET /api/eth-price
router.get('/', async (req, res) => {
  try {
    const now = Date.now();

    if (currentPrice === null) {
      // first call — grab real price from kraken
      const price = await getEthPriceFromKraken();
      currentPrice = price;
      initialPrice = price;
      previousPrice = price;
      lastFetchedAt = now;
      priceHistory.push({ price, time: now });
      console.log(`eth price initialized: $${price}`);
    } else if (now - lastFetchedAt > CACHE_TTL) {
      // cache expired, simulate new price
      previousPrice = currentPrice;
      currentPrice = applyFluctuation(currentPrice);
      lastFetchedAt = now;
      priceHistory.push({ price: currentPrice, time: now });

      // don't let history grow forever
      if (priceHistory.length > 100) {
        priceHistory = priceHistory.slice(-100);
      }
    }
    // else: still within cache window, return last known price

    res.json({
      price: currentPrice,
      lastUpdated: new Date(lastFetchedAt).toISOString(),
      up: currentPrice >= previousPrice,
      change24h: updateDayChange(),
    });
  } catch (err) {
    console.error('eth price error:', err);
    res.status(500).json({ error: 'Failed to fetch ETH price' });
  }
});

module.exports = router;
