import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ControlPanel from './ControlPanel';

describe('ControlPanel', () => {
  const mockConfig = {
    mu: 0.05,
    sigma: 0.2,
    nPaths: 5000,
    S0: 100,
  };

  const mockOnUpdate = vi.fn();

  it('renders all controls', () => {
    render(<ControlPanel config={mockConfig} onUpdate={mockOnUpdate} />);
    expect(screen.getByText(/Mean Return \(μ\)/i)).toBeDefined();
    expect(screen.getByText(/Volatility \(σ\)/i)).toBeDefined();
    expect(screen.getByText(/Simulation Paths/i)).toBeDefined();
  });

  it('calls onUpdate when mu slider changes', () => {
    render(<ControlPanel config={mockConfig} onUpdate={mockOnUpdate} />);
    const muSlider = screen.getByLabelText(/Mean Return \(μ\)/i);
    fireEvent.change(muSlider, { target: { value: '0.1' } });
    expect(mockOnUpdate).toHaveBeenCalledWith(expect.objectContaining({ mu: 0.1 }));
  });
});
