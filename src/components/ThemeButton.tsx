import { useState } from 'react';
import { SunIcon, MoonIcon } from './icons';
import styles from './ThemeButton.module.css';

type Theme = 'dark' | 'light';

const getSystemTheme = (): Theme => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

export const ThemeButton = () => {
  const [theme, setTheme] = useState(getSystemTheme);
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  const toggleTheme = () => {
    document.documentElement.style.colorScheme = nextTheme;
    setTheme(nextTheme);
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
