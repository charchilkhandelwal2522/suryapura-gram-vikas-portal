import { site } from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong>{site.name}</strong>
          <span>{site.tagline}</span>
        </div>
        <p className="footer__note">
          यह एक काल्पनिक ग्राम विकास डेमो है — वास्तविक सरकारी पोर्टल नहीं।
        </p>
        <p className="footer__copy">© {year} सूर्यपुरा डेमो · React + Vite</p>
      </div>
    </footer>
  );
}
