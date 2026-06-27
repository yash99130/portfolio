import { useEffect, useState } from 'react';
import { useModal } from '../../context/ModalContext';
import { navLinks } from '../../data/navLinks';
import { siteConfig } from '../../data/siteConfig';
import { handleAnchorClick } from '../../utils/scroll';

export default function Navbar({ activeSection }) {
  const { openBookModal, openTalkModal } = useModal();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const onNavClick = (e, href) => {
    if (handleAnchorClick(e, href)) closeMenu();
  };

  const handleBookClick = () => {
    closeMenu();
    openBookModal();
  };

  const handleTalkClick = () => {
    closeMenu();
    openTalkModal();
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a
          href="#hero"
          className="nav-logo"
          onClick={(e) => onNavClick(e, '#hero')}
        >
          {siteConfig.logo}
          <span className="logo-dot">.</span>
        </a>

        <div className={`nav-menu${menuOpen ? ' active' : ''}`} id="navMenu">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${activeSection === link.href.slice(1) ? ' active' : ''}`}
              onClick={(e) => onNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button type="button" className="nav-btn-book" onClick={handleBookClick}>
            <i className="fas fa-calendar-check" /> Book Now
          </button>
          <button type="button" className="nav-btn-talk" onClick={handleTalkClick}>
            Let&apos;s Talk <i className="fas fa-arrow-right" />
          </button>
          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            id="navToggle"
            aria-label="Menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
