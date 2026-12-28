import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { App } from './App';

afterEach(cleanup);

test('asks the question as the main heading', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'What are you hiring for?'
    })
  ).toBeInTheDocument();
});

test.each([
  ['/', 'Integrations'],
  ['/?for=backend', 'Backend'],
  ['/?for=healthcare', 'Industry experience'],
  ['/?for=react', 'Frontend'],
  ['/?for=nonsense', 'Integrations']
])('%s opens %s', (link, name) => {
  window.history.replaceState(null, '', link);
  render(<App />);

  expect(
    screen.getByRole('button', { name, pressed: true })
  ).toBeInTheDocument();
});
