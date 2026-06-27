import ProjectImageCarousel from './ProjectImageCarousel';

const LINK_ICONS = {
  'play-store': 'fab fa-google-play',
  'app-store': 'fab fa-apple',
  'live-site': 'fas fa-globe',
  github: 'fab fa-github',
};

export default function ProjectCard({ project, imageOnRight = false }) {
  return (
    <article className={`project-showcase-card${imageOnRight ? ' reversed' : ''}`}>
      <div className="project-showcase-media">
        <ProjectImageCarousel projectId={project.id} />
      </div>

      <div className="project-showcase-content">
        <div className="project-showcase-header">
          <span className={`project-category-tag variant-${project.categoryVariant}`}>
            {project.category}
          </span>
          <span className="project-year">{project.year}</span>
        </div>

        <h3 className="project-showcase-title">{project.title}</h3>

        {project.role && <p className="project-showcase-role">{project.role}</p>}

        <p className="project-showcase-desc">{project.description}</p>

        {project.contribution && (
          <p className="project-showcase-contribution">{project.contribution}</p>
        )}

        {project.technologies?.length > 0 && (
          <div className="project-showcase-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        )}

        {project.stats?.length > 0 && (
          <div className="project-showcase-stats">
            {project.stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="project-stat">
                <span className="project-stat-value">{stat.value}</span>
                <span className="project-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        )}

        {project.links?.length > 0 && (
          <div className="project-showcase-links">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <i className={LINK_ICONS[link.type] ?? 'fas fa-external-link-alt'} />
                {link.label}
                <i className="fas fa-arrow-right project-link-arrow" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
