import { achievements } from '../../data/achievementsData';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <div className="container">
        <SectionHeader tag="Achievements" title="Recognitions &" accent="Impact" />

        <div className="achievements-grid">
          {achievements.map((item) => (
            <Reveal key={item.id} className="achievement-card">
              <div className="achievement-icon">
                <i className={item.icon} />
              </div>
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
