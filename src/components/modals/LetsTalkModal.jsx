import { useState } from 'react';
import { useModal } from '../../context/ModalContext';
import { siteConfig } from '../../data/siteConfig';
import ModalOverlay from './ModalOverlay';

const CONTACT_INFO = [
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    value: siteConfig.email,
    href: siteConfig.emailHref,
  },
  {
    icon: 'fas fa-map-marker-alt',
    label: 'Location',
    value: 'Remote / Worldwide',
  },
  {
    icon: 'fas fa-clock',
    label: 'Response time',
    value: 'Within 48 hours',
  },
];

export default function LetsTalkModal() {
  const { talkOpen, closeTalkModal } = useModal();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const resetAndClose = () => {
    setSubmitted(false);
    setSending(false);
    setForm({ name: '', email: '', subject: '', message: '' });
    closeTalkModal();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1200);
  };

  if (!talkOpen) return null;

  return (
    <ModalOverlay open={talkOpen} onClose={resetAndClose} labelledBy="talk-modal-title">
      <div className="modal-layout">
        <aside className="modal-sidebar">
          <div className="modal-brand">
            <div className="modal-brand-icon">{siteConfig.logo}</div>
            <span className="modal-brand-name">{siteConfig.name}</span>
          </div>

          <h2 className="modal-sidebar-title talk">Let&apos;s talk</h2>
          <p className="modal-sidebar-desc">
            Have a project in mind or just want to connect? Fill out the form and I&apos;ll get back
            to you within 48 hours.
          </p>

          <ul className="modal-contact-list">
            {CONTACT_INFO.map((item) => (
              <li key={item.label}>
                <span className="modal-detail-icon">
                  <i className={item.icon} />
                </span>
                <div>
                  <strong>{item.label}</strong>
                  {item.href ? (
                    <a href={item.href}>{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="modal-connect">
            <span className="modal-connect-label">Connect</span>
            <div className="modal-connect-links">
              {Object.values(siteConfig.social).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <i className={link.icon} />
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="modal-main">
          <button type="button" className="modal-close" onClick={resetAndClose} aria-label="Close">
            <i className="fas fa-times" />
          </button>

          {submitted ? (
            <div className="modal-success">
              <div className="modal-success-icon">
                <i className="fas fa-paper-plane" />
              </div>
              <h3 id="talk-modal-title">Message sent!</h3>
              <p>
                Thanks for reaching out, {form.name.split(' ')[0] || 'there'}. I&apos;ll review your
                message and get back to you within 48 hours.
              </p>
              <button type="button" className="modal-primary-btn" onClick={resetAndClose}>
                Done
              </button>
            </div>
          ) : (
            <div className="modal-talk-form-wrap">
              <div className="modal-talk-header">
                <h3 id="talk-modal-title">Send a message</h3>
                <span>All fields are required</span>
              </div>

              <form className="modal-form" onSubmit={handleSubmit}>
                <div className="modal-field">
                  <label htmlFor="talk-name">Full name</label>
                  <input
                    id="talk-name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label htmlFor="talk-email">Email address</label>
                  <input
                    id="talk-email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label htmlFor="talk-subject">Subject</label>
                  <input
                    id="talk-subject"
                    type="text"
                    placeholder="Project collaboration"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label htmlFor="talk-message">Message</label>
                  <textarea
                    id="talk-message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="modal-primary-btn full" disabled={sending}>
                  {sending ? (
                    <>Sending... <i className="fas fa-spinner fa-spin" /></>
                  ) : (
                    <>Send Message <i className="fas fa-arrow-right" /></>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </ModalOverlay>
  );
}
