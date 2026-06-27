import { useMemo } from 'react';
import { useModal } from '../../context/ModalContext';
import { floatIcons, typingTexts } from '../../data/heroData';
import { siteConfig } from '../../data/siteConfig';
import { useParallax } from '../../hooks/useParallax';
import { useTypingEffect } from '../../hooks/useTypingEffect';

function StatParticle({ style }) {
  return <div className="particle" style={style} />;
}

export default function Hero() {
  const { openBookModal, openTalkModal } = useModal();
  const typingText = useTypingEffect(typingTexts, 1500);
  useParallax();

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const size = Math.random() * 3 + 1;
        return {
          id: i,
          style: {
            width: `${size}px`,
            height: `${size}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 10 + 6}s`,
            animationDelay: `${Math.random() * 5}s`,
            background: Math.random() > 0.5 ? 'var(--accent)' : 'rgba(37,99,235,0.5)',
          },
        };
      }),
    []
  );

  const socialLinks = Object.values(siteConfig.social);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-glow" />
        <div className="hero-grid" />
        <div className="hero-particles" id="heroParticles">
          {particles.map((p) => (
            <StatParticle key={p.id} style={p.style} />
          ))}
        </div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            {siteConfig.badge}
          </div>
          <p className="hero-greeting">{siteConfig.greeting}</p>
          <h1 className="hero-title">{siteConfig.name}</h1>
          <p className="hero-subtitle">
            <span className="typing-text" id="typingText">
              {typingText}
            </span>
            <span className="typing-cursor">|</span>
          </p>
          <p className="hero-location">
            <i className="fas fa-map-marker-alt" /> {siteConfig.location}
          </p>
          <p
            className="hero-desc"
            dangerouslySetInnerHTML={{ __html: siteConfig.description }}
          />
          <div className="hero-contact-row">
            <a href={siteConfig.phoneHref} className="hero-contact-item">
              <i className="fas fa-phone-alt" /> {siteConfig.phone}
            </a>
            <a href={siteConfig.emailHref} className="hero-contact-item">
              <i className="fas fa-envelope" /> {siteConfig.email}
            </a>
          </div>
          <div className="hero-buttons">
            <button type="button" className="btn btn-warm-outline" onClick={openBookModal}>
              <i className="fas fa-calendar-check" /> Book Now
            </button>
            <button type="button" className="btn btn-warm" onClick={openTalkModal}>
              Let&apos;s Talk <i className="fas fa-arrow-right" />
            </button>
          </div>
          <div className="hero-social">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label={link.label}
              >
                <i className={link.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-avatar-frame">
            <div className="hero-avatar-ring" />
            <div className="hero-avatar-inner">
              <i className="fas fa-code" />
            </div>
            {floatIcons.map((item) => (
              <div key={item.className} className={`float-icon ${item.className}`}>
                <i className={item.icon} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
      </div>
    </section>
  );
}
