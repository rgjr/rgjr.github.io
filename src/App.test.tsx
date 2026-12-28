import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { App } from './App';
import { projects, topics } from './content';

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

test.each(topics)(
  'choosing $name shows its answer and evidence',
  ({ name, answer, evidence }) => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name }));

    expect(screen.getByText(answer)).toBeInTheDocument();
    evidence.forEach(({ what }) => {
      expect(screen.getByText(what)).toBeInTheDocument();
    });
  }
);

test('choosing a topic updates the link', () => {
  window.history.replaceState(null, '', '/');
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Backend' }));

  expect(window.location.search).toBe('?for=backend');
});

test('shows only published projects', () => {
  render(<App />);

  projects.forEach(({ name, published }) => {
    const headings = screen.queryAllByRole('heading', { name });
    expect(headings).toHaveLength(published ? 1 : 0);
  });
});
