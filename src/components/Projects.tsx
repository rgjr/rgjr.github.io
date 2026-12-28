import { projects } from '../content';
import { FeaturedProject } from './FeaturedProject';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export const Projects = () => {
  const [featured, ...others] = projects.filter((project) => project.published);

  if (!featured) {
    return null;
  }

  return (
    <section aria-label="Projects" className={styles.panel}>
      <div className={styles.columns}>
        <FeaturedProject project={featured} />
        {others.length > 0 && (
          <div className={styles.others}>
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
