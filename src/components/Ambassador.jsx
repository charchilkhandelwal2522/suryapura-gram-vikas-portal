import { ambassador } from '../data/content';

export default function Ambassador() {
  return (
    <section id="vision" className="ambassador section">
      <div className="container ambassador__grid">
        <div className="ambassador__portrait">
          <div className="portrait-frame">
            <div className="portrait-frame__inner">
              <svg viewBox="0 0 200 260" className="portrait-svg" aria-hidden="true">
                <rect width="200" height="260" fill="#1a4d2e" rx="12" />
                <circle cx="100" cy="80" r="45" fill="#d4a574" />
                <ellipse cx="100" cy="75" rx="50" ry="25" fill="#2c1810" />
                <path
                  d="M55 130 Q100 110 145 130 L155 240 Q100 250 45 240 Z"
                  fill="#c45c26"
                />
                <path d="M70 125 L130 125 L135 200 L65 200 Z" fill="#5c4033" />
                <circle cx="100" cy="55" r="12" fill="#e8b84a" />
                <text x="100" y="230" textAnchor="middle" fill="#e8b84a" fontSize="11" fontFamily="serif">
                  विकास
                </text>
              </svg>
            </div>
            <div className="portrait-frame__badge">
              <span>★</span> अम्बेसडर
            </div>
          </div>
        </div>

        <div className="ambassador__content">
          <p className="section-label">{ambassador.role}</p>
          <h2 className="section-title">{ambassador.title}</h2>
          <h3 className="ambassador__name">{ambassador.name}</h3>
          <blockquote className="ambassador__quote">{ambassador.quote}</blockquote>
          <p className="ambassador__bio">{ambassador.bio}</p>
          <ul className="ambassador__achievements">
            {ambassador.achievements.map((item) => (
              <li key={item}>
                <span className="check">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
