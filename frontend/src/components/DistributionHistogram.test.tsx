import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DistributionHistogram from './DistributionHistogram';

// Mock Recharts since it uses SVG and can be tricky in JSDoc
vi.mock('recharts', async (importOriginal) => {
  const original = await importOriginal<Record<string, unknown>>();
  return {
    ...original,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
  };
});

describe('DistributionHistogram', () => {
  const mockData = [
    { bin: 90, count: 5 },
    { bin: 100, count: 20 },
    { bin: 110, count: 5 },
  ];

  it('renders without crashing', () => {
    render(<DistributionHistogram data={mockData} var95={95} />);
    expect(screen.getByTestId('responsive-container')).toBeDefined();
  });

  it('displays the chart title', () => {
    render(<DistributionHistogram data={mockData} var95={95} />);
    expect(screen.getByText(/Return Distribution/i)).toBeDefined();
  });
});
