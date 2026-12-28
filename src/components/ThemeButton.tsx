import { useState } from 'react';
import { SunIcon, MoonIcon } from './icons';
import styles from './ThemeButton.module.css';

type Theme = 'dark' | 'light';

const getCurrentTheme = (): Theme => {
  const savedTheme = document.documentElement.style.colorScheme;
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

export const ThemeButton = () => {
  const [theme, setTheme] = useState(getCurrentTheme);
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  const toggleTheme = () => {
    document.documentElement.style.colorScheme = nextTheme;
    setTheme(nextTheme);

    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // Storage is blocked, so the choice lasts until the page closes.
    }
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={nextTheme === 'dark' ? 'Dark mode' : 'Light mode'}
      onClick={toggleTheme}
    >
      {nextTheme === 'light' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};
