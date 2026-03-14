import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from './HomePage';

// Mock the hook so the test doesn't hit a real API
jest.mock('../../hooks/useUsers', () => ({
  useHealth: () => ({
    data: { status: 'ok', timestamp: '2024-01-01T00:00:00.000Z', uptime: 42 },
    isLoading: false,
    isError: false,
    error: null,
  }),
}));

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('HomePage', () => {
  it('renders the welcome heading', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByRole('heading', { name: /welcome to ats lti/i })).toBeInTheDocument();
  });

  it('displays API health status when data is available', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByText(/✅ ok/i)).toBeInTheDocument();
  });

  it('shows uptime value', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByText(/42\.00 s/i)).toBeInTheDocument();
  });
});
