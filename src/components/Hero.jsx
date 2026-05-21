import { hero, site } from '../data/content';

export default function Hero({ onExplore, onMeet }) {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__sun" />
        <div className="hero__fields" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__badge">{hero.badge}</span>
          <h1 className="hero__title">
            {hero.title}
            <br />
            <em>{hero.titleAccent}</em>
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>
          <div className="hero__meta">
            <span>{site.district}</span>
            <span className="hero__dot" />
            <span>{site.population}</span>
          </div>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onExplore}>
              {hero.ctaPrimary}
            </button>
            <button type="button" className="btn btn--ghost" onClick={onMeet}>
              {hero.ctaSecondary}
            </button>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero-card">
            <div className="hero-card__sky">
              <div className="hero-card__sun-icon" />
            </div>
            <div className="hero-card__landscape">
              <div className="hero-card__hills" />
              <div className="hero-card__road" />
              <div className="hero-card__trees">
                <span /><span /><span />
              </div>
            </div>
            <div className="hero-card__figure">
              <svg viewBox="0 0 120 200" className="leader-svg">
                <defs>
                  <linearGradient id="shawl" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c45c26" />
                    <stop offset="100%" stopColor="#8b3a1a" />
                  </linearGradient>
                </defs>
                <ellipse cx="60" cy="185" rx="35" ry="8" fill="rgba(0,0,0,0.15)" />
                <path d="M45 95 L75 95 L80 175 L40 175 Z" fill="url(#shawl)" />
                <rect x="48" y="70" width="24" height="30" rx="4" fill="#5c4033" />
                <circle cx="60" cy="52" r="18" fill="#d4a574" />
                <path d="M42 48 Q60 28 78 48" fill="#2c1810" />
                <path d="M55 65 L60 85 L65 65" stroke="#e8b84a" strokeWidth="3" fill="none" />
                <circle cx="60" cy="40" r="6" fill="#e8b84a" opacity="0.9" />
              </svg>
            </div>
            <p className="hero-card__caption">ग्राम विकास अम्बेसडर</p>
          </div>
        </div>
      </div>
    </section>
  );
}
