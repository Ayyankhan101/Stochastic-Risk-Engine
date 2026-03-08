import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ConfidenceBandChart from './ConfidenceBandChart';

// Mock Recharts since it uses SVG and can be tricky in JSDoc
vi.mock('recharts', async (importOriginal) => {
  const original = await importOriginal<Record<string, unknown>>();
  return {
    ...original,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
  };
});

describe('ConfidenceBandChart', () => {
  const mockData = [
    { time: 0, mean: 100, upper: 105, lower: 95 },
    { time: 1, mean: 102, upper: 108, lower: 96 },
  ];

  it('renders without crashing', () => {
    render(<ConfidenceBandChart data={mockData} />);
    expect(screen.getByTestId('responsive-container')).toBeDefined();
  });

  it('displays the chart title', () => {
    render(<ConfidenceBandChart data={mockData} />);
    expect(screen.getByText(/Price Path Projection/i)).toBeDefined();
  });
});
