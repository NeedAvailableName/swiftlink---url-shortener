import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ShortenerForm from '@/components/ShortenerForm';

// Mock toast
vi.mock('react-hot-toast', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('ShortenerForm', () => {
  it('renders correctly', () => {
    render(<ShortenerForm onSuccess={() => {}} />);
    expect(screen.getByPlaceholderText(/paste your long link here/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /shorten/i })).toBeInTheDocument();
  });

  it('updates input value on change', () => {
    render(<ShortenerForm onSuccess={() => {}} />);
    const input = screen.getByPlaceholderText(/paste your long link here/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'https://google.com' } });
    expect(input.value).toBe('https://google.com');
  });
});
