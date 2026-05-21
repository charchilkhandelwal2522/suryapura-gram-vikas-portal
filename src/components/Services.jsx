import { services } from '../data/content';

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container">
        <header className="section-header">
          <p className="section-label">ग्राम सेवाएं</p>
          <h2 className="section-title">हर ज़रूरत, एक मंच पर</h2>
          <p className="section-desc">
            शिक्षा से लेकर डिजिटल पहचान तक — सूर्यपुरा के विकास के छह स्तंभ।
          </p>
        </header>

        <div className="services__grid">
          {services.map((service) => (
            <article
              key={service.id}
              className={`service-card service-card--${service.color}`}
            >
              <div className="service-card__icon" aria-hidden="true">
                {service.icon}
              </div>
              <div className="service-card__head">
                <h3>{service.title}</h3>
                <span>{service.subtitle}</span>
              </div>
              <p className="service-card__desc">{service.description}</p>
              <ul className="service-card__tags">
                {service.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
