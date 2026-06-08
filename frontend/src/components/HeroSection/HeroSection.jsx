import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero fade-in-up" id="hero-section">
      <div className="hero__badge">
        <span className="dot"></span>
        Live on Ethereum
      </div>

      <h1 className="hero__title">
        Tokenize <span className="gradient-text">Real World</span>
        <br />
        Assets on Chain
      </h1>

      <p className="hero__subtitle">
        Invest in premium real estate properties with fractional ownership.
        Powered by Ethereum, backed by real assets.
      </p>

      <div className="hero__actions">
        <button className="hero__btn hero__btn--primary" id="explore-btn">
          Explore Properties
        </button>
        <button className="hero__btn hero__btn--secondary" id="learn-more-btn">
          Learn More →
        </button>
      </div>
    </section>
  );
}
