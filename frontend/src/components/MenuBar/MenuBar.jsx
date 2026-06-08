import './MenuBar.css';

export default function MenuBar({ ethData }) {
  return (
    <header className="menubar" id="menubar">
      <div className="menubar__logo" id="menubar-logo">
        <div className="menubar__logo-icon">⬡</div>
        <span>Blockvion</span>
      </div>

      <div className="menubar__right">
        {ethData && (
          <div className="menubar__eth-ticker" id="eth-ticker">
            <span className="eth-icon">Ξ</span>
            <span className="eth-price">${ethData.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span className={`eth-change ${ethData.up ? 'up' : 'down'}`}>
              {ethData.up ? '▲' : '▼'} {Math.abs(ethData.change24h)}%
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
