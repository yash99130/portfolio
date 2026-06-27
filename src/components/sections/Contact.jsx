import { useRef, useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

const contactItems = [
  {
    icon: 'fas fa-phone-alt',
    label: 'Phone',
    href: siteConfig.phoneHref,
    value: siteConfig.phone,
    isLink: true,
  },
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    href: siteConfig.emailHref,
    value: siteConfig.email,
    isLink: true,
  },
  {
    icon: 'fas fa-map-marker-alt',
    label: 'Location',
    value: siteConfig.contact.location,
    isLink: false,
  },
  {
    icon: 'fab fa-linkedin-in',
    label: siteConfig.contact.linkedin.label,
    href: siteConfig.contact.linkedin.href,
    value: siteConfig.contact.linkedin.display,
    isLink: true,
  },
  {
    icon: 'fab fa-github',
    label: siteConfig.contact.github.label,
    href: siteConfig.contact.github.href,
    value: siteConfig.contact.github.display,
    isLink: true,
  },
];

export default function Contact() {
  const [formState, setFormState] = useState('idle');
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');

    setTimeout(() => {
      setFormState('sent');
      setTimeout(() => {
        setFormState('idle');
        formRef.current?.reset();
      }, 3000);
    }, 1500);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <SectionHeader tag="Contact" title="Let's Work" accent="Together" />

        <div className="contact-grid">
          <Reveal className="contact-info">
            <p className="contact-intro">
              Have a project in mind or want to discuss an opportunity? I&apos;m always open to
              meaningful conversations and collaborations.
            </p>
            <div className="contact-items">
              {contactItems.map((item) => (
                <div key={item.label} className="contact-item">
                  <div className="contact-item-icon">
                    <i className={item.icon} />
                  </div>
                  <div>
                    <span className="contact-item-label">{item.label}</span>
                    {item.isLink ? (
                      <a
                        href={item.href}
                        {...(item.href.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <form ref={formRef} className="contact-form" id="contactForm" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <input
                    type="text"
                    className="form-input"
                    id="formName"
                    name="name"
                    placeholder="Your Name"
                    required
                  />
                  <label className="form-label" htmlFor="formName">
                    Your Name
                  </label>
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    className="form-input"
                    id="formEmail"
                    name="email"
                    placeholder="Your Email"
                    required
                  />
                  <label className="form-label" htmlFor="formEmail">
                    Your Email
                  </label>
                </div>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  id="formSubject"
                  name="subject"
                  placeholder="Subject"
                  required
                />
                <label className="form-label" htmlFor="formSubject">
                  Subject
                </label>
              </div>
              <div className="form-group">
                <textarea
                  className="form-input form-ta"
                  id="formMessage"
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  required
                />
                <label className="form-label" htmlFor="formMessage">
                  Message
                </label>
              </div>
              <button
                type="submit"
                className="btn btn-primary form-btn"
                disabled={formState === 'sending'}
                style={formState === 'sent' ? { background: 'var(--accent)' } : undefined}
              >
                {formState === 'sending' && (
                  <>
                    Sending... <i className="fas fa-spinner fa-spin" />
                  </>
                )}
                {formState === 'sent' && (
                  <>
                    Message Sent! <i className="fas fa-check" />
                  </>
                )}
                {formState === 'idle' && (
                  <>
                    Send Message <i className="fas fa-paper-plane" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
