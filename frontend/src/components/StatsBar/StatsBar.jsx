import './StatsBar.css';

export default function StatsBar({ ethData }) {
  return (
    <div className="statsbar fade-in-up delay-1" id="stats-bar">
      <div className="statsbar__item">
        <span className="statsbar__value statsbar__value--accent">$128M+</span>
        <span className="statsbar__label">Total Volume</span>
      </div>

      <div className="statsbar__divider" />

      <div className="statsbar__item">
        <span className="statsbar__value">2,450</span>
        <span className="statsbar__label">Properties Listed</span>
      </div>

      <div className="statsbar__divider" />

      <div className="statsbar__item">
        <span className="statsbar__value statsbar__value--accent">8.2%</span>
        <span className="statsbar__label">Avg. Annual Yield</span>
      </div>

      <div className="statsbar__divider" />

      <div className="statsbar__item">
        <span className="statsbar__value">
          {ethData ? (
            <span style={{ color: ethData.up ? 'var(--color-green)' : 'var(--color-red)' }}>
              ${ethData.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          ) : (
            '...'
          )}
        </span>
        <span className="statsbar__label">ETH / USD</span>
      </div>
    </div>
  );
}
