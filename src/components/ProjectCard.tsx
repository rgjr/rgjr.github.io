import { type Project } from '../content';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className={styles.card}>
      <h2>{project.name}</h2>
      <p>{project.summary}</p>
      <a href={project.codeUrl}>Read the code</a>
    </article>
  );
};
