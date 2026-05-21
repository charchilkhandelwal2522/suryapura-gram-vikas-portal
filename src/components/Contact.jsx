import { contact } from '../data/content';
import DemoForm from './DemoForm';

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container contact__inner">
        <div className="contact__text">
          <p className="section-label">संपर्क</p>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-desc">{contact.subtitle}</p>
          <div className="contact__cards">
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="contact-card">
              <span className="contact-card__icon">📞</span>
              <span className="contact-card__label">हेल्पलाइन</span>
              <strong>{contact.phone}</strong>
            </a>
            <a href={`mailto:${contact.email}`} className="contact-card">
              <span className="contact-card__icon">✉️</span>
              <span className="contact-card__label">ईमेल</span>
              <strong>{contact.email}</strong>
            </a>
            <div className="contact-card contact-card--static">
              <span className="contact-card__icon">📍</span>
              <span className="contact-card__label">पता</span>
              <strong>{contact.address}</strong>
            </div>
          </div>
        </div>
        <DemoForm />
      </div>
    </section>
  );
}
