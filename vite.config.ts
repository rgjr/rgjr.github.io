import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    // Older targets rewrite light-dark() in a way that ignores the theme button.
    cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5']
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}']
  }
});
