export interface SimulationParams {
  S0: number;
  mu: number;
  sigma: number;
  T: number;
  nPaths: number;
  regime: string;
}

export interface SimulationResult {
  paths: Array<{ time: number; mean: number; lower: number; upper: number }>;
  histogram: Array<{ bin: number; count: number }>;
  metrics: {
    VaR95: number;
    CVaR95: number;
    sharpe: number;
    var_threshold: number;
  };
}

export interface TickerInfo {
  ticker: string;
  currentPrice: number;
  mu: number;
  sigma: number;
  companyName: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function fetchTickerInfo(symbol: string): Promise<TickerInfo> {
  const response = await fetch(`${API_URL}/ticker-info?ticker=${symbol.toUpperCase()}`);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch ticker info');
  }
  return response.json();
}

export async function fetchSimulation(params: SimulationParams): Promise<SimulationResult> {
  const response = await fetch(`${API_URL}/simulate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      S0: params.S0,
      mu: params.mu,
      sigma: params.sigma,
      T: params.T,
      n_paths: params.nPaths,
      regime: params.regime,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch simulation: ${response.statusText}`);
  }

  return response.json();
}
