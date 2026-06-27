import { aboutHighlights, aboutParagraphs, stats } from '../../data/aboutData';
import { useCounter } from '../../hooks/useCounter';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

function StatCard({ icon, target, label, enabled }) {
  const { count, ref } = useCounter(target, enabled);

  return (
    <div className="stat-card" ref={ref}>
      <i className={icon} />
      <span className="stat-num" data-target={target}>
        {count}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function About({ animationsEnabled = true }) {
  return (
    <section className="about" id="about">
      <div className="container">
        <SectionHeader tag="About Me" title="Crafting Digital" accent="Experiences" />

        <div className="about-grid">
          <Reveal className="about-content">
            {aboutParagraphs.map((text, index) => (
              <p key={index} className="about-text">
                {text}
              </p>
            ))}
            <div className="about-highlights">
              {aboutHighlights.map((item) => (
                <div key={item} className="about-hl">
                  <i className="fas fa-check-circle" /> {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="about-stats">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                icon={stat.icon}
                target={stat.target}
                label={stat.label}
                enabled={animationsEnabled}
              />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
