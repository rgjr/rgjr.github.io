import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('asks the question as the main heading', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'What are you hiring for?'
    })
  ).toBeInTheDocument();
});
