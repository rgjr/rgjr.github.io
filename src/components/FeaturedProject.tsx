import { type Project } from '../content';
import styles from './FeaturedProject.module.css';

interface FeaturedProjectProps {
  project: Project;
}

export const FeaturedProject = ({ project }: FeaturedProjectProps) => {
  return (
    <article className={styles.featured}>
      <h2>{project.name}</h2>
      <p>{project.summary}</p>
      <div className={styles.links}>
        {project.demoUrl && (
          <a href={project.demoUrl} className={styles.demo}>
            Open the live demo
          </a>
        )}
        <a href={project.codeUrl}>Read the code</a>
      </div>
    </article>
  );
};
