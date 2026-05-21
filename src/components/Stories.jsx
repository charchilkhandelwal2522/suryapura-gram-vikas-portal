import { stories } from '../data/content';

export default function Stories() {
  return (
    <section id="stories" className="stories section">
      <div className="container">
        <header className="section-header">
          <p className="section-label">ग्राम की आवाज़</p>
          <h2 className="section-title">जिन्होंने बदला सूर्यपुरा</h2>
          <p className="section-desc">
            शिक्षा, खेती और पंचायत — तीन कहानियां, एक उम्मीद।
          </p>
        </header>

        <div className="stories__grid">
          {stories.map((story) => (
            <article key={story.name} className="story-card">
              <div className="story-card__avatar" aria-hidden="true">
                {story.avatar}
              </div>
              <blockquote>
                <p>&ldquo;{story.text}&rdquo;</p>
              </blockquote>
              <footer>
                <strong>{story.name}</strong>
                <span>{story.role}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
