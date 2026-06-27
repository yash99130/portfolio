import { technologies } from '../../data/skillsData';

function TechBadge({ tech }) {
  return (
    <span className="tech-badge" style={{ '--tech-color': tech.color }}>
      <i className={tech.icon} aria-hidden="true" />
      <span>{tech.name}</span>
    </span>
  );
}

export default function TechMarquee() {
  const track = [...technologies, ...technologies];

  return (
    <div className="tech-marquee-wrap">
      <div className="tech-marquee">
        <div className="tech-marquee-track">
          {track.map((tech, index) => (
            <TechBadge key={`${tech.id}-${index}`} tech={tech} />
          ))}
        </div>
      </div>
    </div>
  );
}
