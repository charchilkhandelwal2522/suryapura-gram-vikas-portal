import { stats } from '../data/content';
import { useInView } from '../hooks/useInView';

export default function ImpactStats() {
  const [ref, visible] = useInView();

  return (
    <section className="stats" aria-label="प्रभाव आंकड़े">
      <div ref={ref} className={`container stats__grid reveal ${visible ? 'reveal--visible' : ''}`}>
        {stats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <span className="stat-card__icon" aria-hidden="true">
              {stat.icon}
            </span>
            <p className="stat-card__value">{stat.value}</p>
            <p className="stat-card__label">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
