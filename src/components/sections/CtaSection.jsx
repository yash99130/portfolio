import { useModal } from '../../context/ModalContext';
import Reveal from '../ui/Reveal';

export default function CtaSection() {
  const { openBookModal, openTalkModal } = useModal();

  return (
    <section className="cta-section" id="lets-talk">
      <div className="container">
        <Reveal className="cta-card">
          <span className="cta-tag">
            <i className="fas fa-rocket" /> Let&apos;s Collaborate
          </span>
          <h2 className="cta-title">Have a Project in Mind?</h2>
          <p className="cta-desc">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to
            build something amazing together. Let&apos;s turn your vision into reality.
          </p>
          <div className="cta-buttons">
            <button type="button" className="btn btn-warm-outline btn-lg" onClick={openBookModal}>
              <i className="fas fa-calendar-check" /> Book Now
            </button>
            <button type="button" className="btn btn-warm btn-lg" onClick={openTalkModal}>
              Let&apos;s Talk <i className="fas fa-arrow-right" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
