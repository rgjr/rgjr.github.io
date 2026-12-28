import { links } from '../content';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>Hiring for something else? Ask me.</p>
      <a href={`mailto:${links.email}`}>{links.email}</a>
    </footer>
  );
};
