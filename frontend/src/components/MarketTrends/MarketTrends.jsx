import { useState, useEffect } from 'react';
import './MarketTrends.css';

export default function MarketTrends({ ethData }) {
  const [flash, setFlash] = useState(false);
  const [prevPrice, setPrevPrice] = useState(null);

  // Flash effect when price changes
  useEffect(() => {
    if (ethData?.price && ethData.price !== prevPrice) {
      setFlash(true);
      setPrevPrice(ethData.price);
      const timer = setTimeout(() => setFlash(false), 800);
      return () => clearTimeout(timer);
    }
  }, [ethData?.price]);

  const ethPrice = ethData?.price || 0;
  const isUp = ethData?.up;
  const change = ethData?.change24h || 0;
  const lastUpdated = ethData?.lastUpdated
    ? new Date(ethData.lastUpdated).toLocaleTimeString()
    : '--:--:--';

  return (
    <section className="market-trends fade-in-up delay-2" id="market-trends">
      {/* Header */}
      <div className="market-trends__header">
        <h2 className="market-trends__title" id="market-trends-title">
          Market <span className="gradient-text">Trends</span>
        </h2>
        <div className="market-trends__live-badge">
          <span className="pulse"></span>
          Live — Updates every 10s
        </div>
      </div>

      {/* Main Price Display */}
      <div className={`price-display ${flash ? 'price-display--flash' : ''}`} id="eth-price-display">
        <div className="price-display__icon">
          <span className="price-display__eth-logo">Ξ</span>
        </div>

        <div className="price-display__label">Ethereum (ETH/USD)</div>

        <div className="price-display__value" id="eth-price-value">
          ${ethPrice > 0
            ? ethPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
            : '----.--'}
        </div>

        <div className={`price-display__change ${isUp ? 'price-display__change--up' : 'price-display__change--down'}`} id="eth-price-change">
          <span className="price-display__arrow">{isUp ? '▲' : '▼'}</span>
          <span>{Math.abs(change).toFixed(2)}%</span>
          <span className="price-display__change-label">24h Change</span>
        </div>

        <div className="price-display__meta">
          <span>Last updated: {lastUpdated}</span>
        </div>

        {/* Mini price bar animation */}
        <div className="price-display__bars" id="price-bars">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className={`price-display__bar ${isUp ? 'price-display__bar--up' : 'price-display__bar--down'}`}
              style={{
                height: `${15 + Math.random() * 45}px`,
                animationDelay: `${i * 0.08}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="price-stats" id="price-stats">
        <div className="price-stat">
          <span className="price-stat__label">Status</span>
          <span className={`price-stat__value ${isUp ? 'price-stat__value--green' : 'price-stat__value--red'}`}>
            {isUp ? '🟢 Bullish' : '🔴 Bearish'}
          </span>
        </div>
        <div className="price-stat__divider" />
        <div className="price-stat">
          <span className="price-stat__label">ETH Price</span>
          <span className="price-stat__value">
            ${ethPrice > 0 ? ethPrice.toLocaleString(undefined, { minimumFractionDigits: 2 }) : '...'}
          </span>
        </div>
        <div className="price-stat__divider" />
        <div className="price-stat">
          <span className="price-stat__label">24h Change</span>
          <span className={`price-stat__value ${isUp ? 'price-stat__value--green' : 'price-stat__value--red'}`}>
            {isUp ? '+' : ''}{change.toFixed(2)}%
          </span>
        </div>
        <div className="price-stat__divider" />
        <div className="price-stat">
          <span className="price-stat__label">Refresh</span>
          <span className="price-stat__value">Every 10s</span>
        </div>
      </div>
    </section>
  );
}
