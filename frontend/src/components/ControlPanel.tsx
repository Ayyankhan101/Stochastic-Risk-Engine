import { Settings2, Search, Loader2, TrendingUp, Zap, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { fetchTickerInfo } from '../api/simulationApi';

interface SimulationConfig {
  mu: number;
  sigma: number;
  nPaths: number;
  S0: number;
  regime: string;
}

interface ControlPanelProps {
  config: SimulationConfig;
  onUpdate: (config: SimulationConfig) => void;
}

const QUICK_ASSETS = [
  { label: 'BTC', symbol: 'BTC-USD', cat: 'Crypto' },
  { label: 'ETH', symbol: 'ETH-USD', cat: 'Crypto' },
  { label: 'Gold', symbol: 'GC=F', cat: 'Comm' },
  { label: 'Silver', symbol: 'SI=F', cat: 'Comm' },
  { label: 'Crude Oil', symbol: 'CL=F', cat: 'Comm' },
  { label: 'S&P 500', symbol: 'SPY', cat: 'Index' },
  { label: 'Nasdaq', symbol: 'QQQ', cat: 'Index' },
  { label: 'Apple', symbol: 'AAPL', cat: 'Stock' },
  { label: 'Microsoft', symbol: 'MSFT', cat: 'Stock' },
  { label: 'Nvidia', symbol: 'NVDA', cat: 'Stock' },
  { label: 'Tesla', symbol: 'TSLA', cat: 'Stock' },
  { label: 'Amazon', symbol: 'AMZN', cat: 'Stock' },
  { label: 'Google', symbol: 'GOOGL', cat: 'Stock' },
  { label: 'Meta', symbol: 'META', cat: 'Stock' },
  { label: 'JPMorgan', symbol: 'JPM', cat: 'Stock' },
  { label: 'Visa', symbol: 'V', cat: 'Stock' },
  { label: 'Exxon', symbol: 'XOM', cat: 'Stock' },
  { label: 'Walmart', symbol: 'WMT', cat: 'Stock' },
  { label: 'Eli Lilly', symbol: 'LLY', cat: 'Stock' },
  { label: 'Broadcom', symbol: 'AVGO', cat: 'Stock' },
];

export default function ControlPanel({ config, onUpdate }: ControlPanelProps) {
  const [ticker, setTicker] = useState('');
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAsset = async (symbol: string) => {
    setFetching(true);
    setError(null);
    try {
      const info = await fetchTickerInfo(symbol);
      onUpdate({
        ...config,
        S0: info.currentPrice,
        mu: info.mu,
        sigma: info.sigma
      });
      setTicker(symbol);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Asset not found');
    } finally {
      setFetching(false);
    }
  };

  const handleTickerSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker) return;
    await loadAsset(ticker);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdate({
      ...config,
      [name]: e.target.type === 'range' || name === 'nPaths' ? parseFloat(value) : value,
    });
  };

  return (
    <section className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/60 backdrop-blur-sm shadow-xl">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800/60 pb-3">
        <Settings2 className="w-5 h-5 text-blue-400" />
        <h2 className="font-semibold text-lg text-slate-200">Simulation Controls</h2>
      </div>

      <div className="space-y-8 py-2">
        {/* Market Regime / Stress Testing */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Zap className="w-3 h-3" />
            Stress Test Regime
          </label>
          <div className="relative group">
            <select
              name="regime"
              value={config.regime}
              onChange={handleChange}
              className={`w-full bg-slate-950 border ${config.regime !== 'standard' ? 'border-orange-500/50 text-orange-400' : 'border-slate-800 text-slate-300'} text-xs font-bold rounded-xl py-3 px-4 appearance-none cursor-pointer transition-all outline-none`}
            >
              <option value="standard">Standard (Historical Mean)</option>
              <option value="2008_crisis">2008 Financial Crisis</option>
              <option value="2020_crash">2020 COVID Crash</option>
              <option value="dot_com">Dot-com Bubble</option>
              <option value="bull_market">Strong Bull Market</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <AlertCircle className={`w-4 h-4 ${config.regime !== 'standard' ? 'text-orange-500' : 'text-slate-600'}`} />
            </div>
          </div>
          {config.regime !== 'standard' && (
            <p className="text-[10px] text-orange-500/80 italic font-medium">
              * Overlays historical volatility and drift shocks.
            </p>
          )}
        </div>

        {/* Ticker Search */}
        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Market Watchlist
          </label>
          <div className="grid grid-cols-4 gap-2">
            {QUICK_ASSETS.map((asset) => (
              <button
                key={asset.symbol}
                onClick={() => loadAsset(asset.symbol)}
                className="bg-slate-950/60 hover:bg-blue-600/20 border border-slate-800 hover:border-blue-500/50 text-[9px] font-black py-2 rounded-lg transition-all text-slate-400 hover:text-blue-400 uppercase tracking-tighter"
                title={`${asset.label} (${asset.symbol})`}
              >
                {asset.label.split(' ')[0]}
              </button>
            ))}
          </div>

          <form onSubmit={handleTickerSearch} className="space-y-2 pt-2 border-t border-slate-800/60">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Custom Asset Search
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  placeholder="AAPL, BTC-USD..."
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-xl py-2 px-4 focus:ring-blue-500 focus:border-blue-500 outline-none uppercase"
                />
              </div>
              <button
                type="submit"
                disabled={fetching}
                className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white p-2 rounded-xl transition-colors"
              >
                {fetching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              </button>
            </div>
          </form>
          {error && <p className="text-[10px] text-red-500 font-medium px-1">{error}</p>}
        </div>

        {/* Start Price (S0) */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label htmlFor="S0" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Start Price ($)
            </label>
            <span className="text-xs font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800 text-emerald-400">
              ${config.S0.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            id="S0"
            name="S0"
            min="1"
            max={Math.max(1000, config.S0 * 2)}
            step="1"
            value={config.S0}
            onChange={handleChange}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Mean Return (mu) */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label htmlFor="mu" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Mean Return (μ)
            </label>
            <span className="text-xs font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800 text-blue-400">
              {(config.mu * 100).toFixed(1)}%
            </span>
          </div>
          <input
            type="range"
            id="mu"
            name="mu"
            min="-1.0"
            max="1.0"
            step="0.01"
            value={config.mu}
            onChange={handleChange}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] text-slate-600 font-medium">
            <span>-100%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Volatility (sigma) */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label htmlFor="sigma" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Volatility (σ)
            </label>
            <span className="text-xs font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800 text-orange-400">
              {(config.sigma * 100).toFixed(1)}%
            </span>
          </div>
          <input
            type="range"
            id="sigma"
            name="sigma"
            min="0.01"
            max="1.0"
            step="0.01"
            value={config.sigma}
            onChange={handleChange}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-[10px] text-slate-600 font-medium">
            <span>1%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Path Count */}
        <div className="space-y-3 pt-2">
          <label htmlFor="nPaths" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Simulation Paths
          </label>
          <div className="relative">
            <select
              id="nPaths"
              name="nPaths"
              value={config.nPaths}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block p-3 appearance-none cursor-pointer hover:border-slate-700 transition-colors"
            >
              <option value="1000">1,000 Paths (Fast)</option>
              <option value="5000">5,000 Paths (Standard)</option>
              <option value="10000">10,000 Paths (High Precision)</option>
              <option value="20000">20,000 Paths (Quant Grade)</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
