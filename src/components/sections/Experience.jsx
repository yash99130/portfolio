import { experienceItems } from '../../data/experienceData';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <SectionHeader tag="Experience" title="Professional" accent="Journey" />

        <div className="experience-timeline">
          {experienceItems.map((item, index) => (
            <Reveal key={item.id} className={`experience-item${item.current ? ' current' : ''}`}>
              <div className="experience-rail">
                <div className="experience-node">
                  {item.current && <span className="experience-node-pulse" />}
                </div>
                {index < experienceItems.length - 1 && <div className="experience-line" />}
              </div>

              <article className="experience-card">
                <div className="experience-card-header">
                  <div className="experience-company-block">
                    <div className="experience-company-icon">
                      {item.company.charAt(0)}
                    </div>
                    <div>
                      <p className="experience-company">{item.company}</p>
                      <h3 className="experience-title">{item.title}</h3>
                    </div>
                  </div>
                  <div className="experience-meta">
                    {item.current && <span className="experience-current-badge">Current</span>}
                    <span className="experience-date">{item.date}</span>
                  </div>
                </div>

                <p className="experience-desc">{item.description}</p>

                {item.skills?.length > 0 && (
                  <div className="experience-skills">
                    <span className="experience-skills-label">Core Skills</span>
                    <div className="experience-skill-badges">
                      {item.skills.map((skill) => (
                        <span key={skill} className="experience-skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
