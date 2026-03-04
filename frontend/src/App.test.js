import { render, screen } from '@testing-library/react';
import App from './App';

test('renders developer name heading', () => {
  render(<App />);
  
  // Option A: Specifically look for the Heading (H1) containing your name
  const nameElement = screen.getByRole('heading', { name: /Chethan Mundigehalla Prabhakar/i });
  
  // Option B: If you just want to check if it exists at least once
  // const nameElements = screen.getAllByText(/Chethan Mundigehalla Prabhakar/i);
  // expect(nameElements.length).toBeGreaterThan(0);

  expect(nameElement).toBeInTheDocument();
});