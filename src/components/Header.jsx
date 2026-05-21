import { useState, useEffect } from 'react';
import { site, navLinks } from '../data/content';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner container">
        <a
          href="#home"
          className="header__brand"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
        >
          <span className="header__logo" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="16" r="8" fill="currentColor" className="logo-sun" />
              <path d="M6 32h28L20 24 6 32z" fill="currentColor" className="logo-hut" />
            </svg>
          </span>
          <span className="header__titles">
            <strong>{site.name}</strong>
            <small>{site.tagline}</small>
          </span>
        </a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`} aria-label="मुख्य नेविगेशन">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <button type="button" onClick={() => scrollTo(link.id)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="header__menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
