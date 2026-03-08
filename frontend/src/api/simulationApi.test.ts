import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchSimulation } from './simulationApi';

describe('simulationApi', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('fetches simulation data successfully', async () => {
    const mockResponse = {
      paths: [{ time: 0, mean: 100, lower: 95, upper: 105 }],
      histogram: [{ bin: 100, count: 10 }],
      metrics: { VaR95: 0.05, CVaR95: 0.07, sharpe: 1.2, var_threshold: 95 }
    };

    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const params = { S0: 100, mu: 0.05, sigma: 0.2, T: 1.0, nPaths: 5000 };
    const result = await fetchSimulation(params);

    expect(fetch).toHaveBeenCalledWith('http://localhost:8000/simulate', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({
        S0: 100,
        mu: 0.05,
        sigma: 0.2,
        T: 1.0,
        n_paths: 5000
      })
    }));
    expect(result).toEqual(mockResponse);
  });

  it('throws error on failed fetch', async () => {
    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      statusText: 'Internal Server Error',
    });

    const params = { S0: 100, mu: 0.05, sigma: 0.2, T: 1.0, nPaths: 5000 };
    await expect(fetchSimulation(params)).rejects.toThrow('Failed to fetch simulation');
  });
});
