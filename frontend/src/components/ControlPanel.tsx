import { Settings2, Zap } from 'lucide-react';

interface SimulationConfig {
  mu: number;
  sigma: number;
  nPaths: number;
  S0: number;
}

interface ControlPanelProps {
  config: SimulationConfig;
  onUpdate: (config: SimulationConfig) => void;
}

export default function ControlPanel({ config, onUpdate }: ControlPanelProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdate({
      ...config,
      [name]: parseFloat(value),
    });
  };

  return (
    <section className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/60 backdrop-blur-sm shadow-xl">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800/60 pb-3">
        <Settings2 className="w-5 h-5 text-blue-400" />
        <h2 className="font-semibold text-lg text-slate-200">Simulation Controls</h2>
      </div>

      <div className="space-y-8 py-2">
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
            min="-0.2"
            max="0.4"
            step="0.01"
            value={config.mu}
            onChange={handleChange}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] text-slate-600 font-medium">
            <span>-20%</span>
            <span>40%</span>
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
              <Zap className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
