import { journey } from '../data/content';

export default function Journey() {
  return (
    <section id="journey" className="journey section">
      <div className="container">
        <header className="section-header section-header--light">
          <p className="section-label">विकास यात्रा</p>
          <h2 className="section-title">सूर्यपुरा की कहानी</h2>
          <p className="section-desc">
            पांच साल, पांच मील के पत्थर — एक गांव का सपना सच होता दिखता है।
          </p>
        </header>

        <ol className="timeline">
          {journey.map((step, i) => (
            <li key={step.year} className="timeline__item">
              <div className="timeline__marker">
                <span className="timeline__year">{step.year}</span>
                {i < journey.length - 1 && <span className="timeline__line" />}
              </div>
              <div className="timeline__body">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
