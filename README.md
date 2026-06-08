# RWA-Price-Tracker

Real-time ETH price tracking dashboard for Real World Asset (RWA) tokenized properties.

## What it does

- Fetches live ETH/USD price from Kraken's public API on server startup
- Simulates realistic price movements (±0-2% fluctuation) after the initial fetch
- Frontend polls the backend every 10 seconds and displays the updated price
- Shows 24h change percentage and bullish/bearish status

## How the pricing logic works

1. **First request** — backend hits Kraken API (`/0/public/Ticker?pair=ETHUSD`) to get the real ETH price
2. **Subsequent requests** — instead of calling Kraken every time, I apply a random ±0-2% fluctuation to the last known price using `Math.random()`. This keeps the price moving realistically without spamming the API
3. **6-second cache** — if two requests come within 6 seconds, the same price is returned (no recalculation). After 6s the price is recalculated
4. **24h change** — simulated with a slow random drift (±0.2% per tick), clamped between -5% and +5% so it stays realistic
5. **up/down flag** — simply compares current price vs previous price to determine direction

## Tech stack

- **Backend**: Node.js + Express (port 4000)
- **Frontend**: Vite + React (port 5173)
- **Price source**: Kraken public API (free, no API key needed)
- **Styling**: Vanilla CSS with dark theme

## Project structure

```
backend/
  server.js              — express server, cors, routes
  routes/ethPrice.js     — /api/eth-price endpoint with simulation logic

frontend/
  src/
    App.jsx              — main app (menubar + market trends widget)
    hooks/useEthPrice.js — custom hook, polls /api/eth-price every 10s
    components/
      MenuBar/           — top bar with logo and live ETH ticker
      MarketTrends/      — main price display widget with animated bars
```

## API response format

```json
GET /api/eth-price

{
  "price": 2065.00,
  "lastUpdated": "2026-06-08T10:14:21.526Z",
  "up": true,
  "change24h": 2.3
}
```

## How to run

```bash
# start backend
cd backend
npm install
npm run dev

# start frontend (in another terminal)
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`, backend on `http://localhost:4000`.
Vite proxy forwards `/api/*` requests to the backend automatically.
