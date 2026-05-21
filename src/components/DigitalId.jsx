import { useInView } from '../hooks/useInView';

const features = [
  { icon: '🪪', label: 'एकीकृत ग्राम आईडी' },
  { icon: '📱', label: 'QR सत्यापन' },
  { icon: '🏥', label: 'स्वास्थ्य रिकॉर्ड' },
  { icon: '📚', label: 'शिक्षा लाभ' },
];

export default function DigitalId() {
  const [ref, visible] = useInView();

  return (
    <section className="digital-id section">
      <div className="container digital-id__grid">
        <div
          ref={ref}
          className={`digital-id__card-wrap reveal ${visible ? 'reveal--visible' : ''}`}
        >
          <article className="id-card" aria-label="काल्पनिक ग्राम डिजिटल कार्ड">
            <header className="id-card__header">
              <span className="id-card__emblem" aria-hidden="true">
                ☀
              </span>
              <div>
                <p className="id-card__gov">ग्राम पंचायत सूर्यपुरा</p>
                <h3>ग्राम डिजिटल पहचान</h3>
              </div>
            </header>
            <div className="id-card__photo" aria-hidden="true">
              <svg viewBox="0 0 80 100">
                <rect width="80" height="100" fill="#2d6a4f" rx="6" />
                <circle cx="40" cy="38" r="18" fill="#d4a574" />
                <path d="M20 75 Q40 60 60 75 L65 95 H15 Z" fill="#c45c26" />
              </svg>
            </div>
            <dl className="id-card__fields">
              <div>
                <dt>नाम</dt>
                <dd>रामेश्वर सिंह</dd>
              </div>
              <div>
                <dt>ग्राम</dt>
                <dd>सूर्यपुरा</dd>
              </div>
              <div>
                <dt>आईडी</dt>
                <dd>SP-2024-0847</dd>
              </div>
            </dl>
            <div className="id-card__qr" aria-hidden="true">
              <div className="id-card__qr-grid">
                {Array.from({ length: 49 }, (_, i) => (
                  <span key={i} className={i % 3 === 0 ? 'on' : ''} />
                ))}
              </div>
            </div>
            <p className="id-card__demo">* काल्पनिक डेमो कार्ड</p>
          </article>
        </div>

        <div className={`digital-id__content reveal reveal--delay ${visible ? 'reveal--visible' : ''}`}>
          <p className="section-label">डिजिटल पहचान</p>
          <h2 className="section-title">हर घर, एक डिजिटल पहचान</h2>
          <p className="section-desc">
            स्वास्थ्य, शिक्षा, योजनाएं और बैंकिंग — सब एक QR से। सूर्यपुरा में १२०+
            परिवार पहले ही जुड़ चुके हैं।
          </p>
          <ul className="digital-id__features">
            {features.map((f) => (
              <li key={f.label}>
                <span aria-hidden="true">{f.icon}</span>
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
