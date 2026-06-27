import { education, languages } from '../../data/educationData';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function Education() {
  return (
    <section className="education" id="education">
      <div className="container">
        <SectionHeader tag="Education" title="Academic" accent="Background" />

        <div className="edu-grid">
          <Reveal className="edu-card">
            <div className="edu-icon">
              <i className={education.icon} />
            </div>
            <h3 className="edu-degree">{education.degree}</h3>
            <p className="edu-school">{education.school}</p>
            <p className="edu-year">{education.year}</p>
          </Reveal>

          <Reveal className="lang-card">
            <h3 className="lang-title">
              <i className="fas fa-language" /> Languages
            </h3>
            <div className="lang-items">
              {languages.map((lang) => (
                <div key={lang.name} className="lang-item">
                  <span className="lang-name">{lang.name}</span>
                  <div className="lang-bar">
                    <div className="lang-fill" style={{ width: `${lang.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
