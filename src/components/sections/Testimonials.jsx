import { testimonials } from '../../data/testimonialsData';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <SectionHeader tag="Testimonials" title="What" accent="People Say" />

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <Reveal key={item.id} className="testimonial-card">
              <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="fas fa-star" />
                ))}
              </div>
              <p className="testimonial-quote">{item.quote}</p>
              <div className="testimonial-author">
                <div
                  className="testimonial-avatar"
                  style={{ background: item.avatarGradient }}
                >
                  <i className="fas fa-user" />
                </div>
                <div>
                  <h4 className="testimonial-name">{item.name}</h4>
                  <p className="testimonial-role">{item.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
