import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

// Mock the global fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ message: 'Mocked Hello from Backend!' }),
  })
);

beforeEach(() => {
  fetch.mockClear();
});

test('renders loading initially', () => {
  render(<App />);
  const loadingElement = screen.getByText(/Loading message from backend.../i);
  expect(loadingElement).toBeInTheDocument();
});

test('renders message from backend after fetching', async () => {
  render(<App />);
  
  await waitFor(() => {
    const successElement = screen.getByText(/Backend says: Mocked Hello from Backend!/i);
    expect(successElement).toBeInTheDocument();
  });
});
