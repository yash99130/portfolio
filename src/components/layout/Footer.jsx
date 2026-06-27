import { siteConfig } from '../../data/siteConfig';

const footerSocial = [siteConfig.social.linkedin, siteConfig.social.github];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <p className="footer-text">
            Designed & Developed by <strong>{siteConfig.name}</strong>
          </p>
          <div className="footer-social">
            {footerSocial.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
              >
                <i className={item.icon} />
              </a>
            ))}
          </div>
          <p className="footer-copy">
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
