import { links } from '../content';
import { ThemeButton } from './ThemeButton';
import styles from './Header.module.css';

export const Header = () => {
  return (
    <header className={styles.bar}>
      <p className={styles.title}>Raul Gutierrez</p>
      <div className={styles.group}>
        <nav aria-label="Profile links" className={styles.menu}>
          <a href={links.resume}>Resume</a>
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
        </nav>
        <ThemeButton />
      </div>
    </header>
  );
};
