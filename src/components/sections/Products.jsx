import { projects } from '../../data/projectsData';
import ProjectCard from '../projects/ProjectCard';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function Products() {
  if (projects.length === 0) return null;

  return (
    <section className="products" id="products">
      <div className="container">
        <SectionHeader tag="Shipments" title="Products I've Built &" accent="Shipped" />

        <div className="projects-list">
          {projects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} imageOnRight={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
