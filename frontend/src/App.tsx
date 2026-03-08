import { useState, useEffect } from 'react';
import { LayoutDashboard, TrendingUp, AlertTriangle, Loader2 } from 'lucide-react';
import ControlPanel from './components/ControlPanel';
import ConfidenceBandChart from './components/ConfidenceBandChart';
import DistributionHistogram from './components/DistributionHistogram';
import { fetchSimulation } from './api/simulationApi';
import type { SimulationParams, SimulationResult } from './api/simulationApi';

function App() {
  const [config, setConfig] = useState<SimulationParams>({
    S0: 100,
    mu: 0.05,
    sigma: 0.2,
    T: 1.0,
    nPaths: 5000,
    regime: 'standard',
  });

  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runSimulation = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSimulation(config);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSimulation();
  }, [config.S0, config.nPaths, config.regime]); // Run on structural changes

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-6 font-sans">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-slate-800 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500/30">
            <LayoutDashboard className="w-8 h-8 text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Monte Carlo Risk Simulation
            </h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">
              Live Market Data Engine · 2026
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={runSimulation}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-900/20"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <TrendingUp className="w-4 h-4" />}
            Run Simulation
          </button>
          
          {!loading && result && (
            <div className="flex items-center gap-2 px-3 py-2 bg-green-900/20 rounded-xl border border-green-500/30 text-green-400">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Engine Ready</span>
            </div>
          )}
        </div>
      </header>

      {error && (
        <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5" />
          <p><strong>Error:</strong> {error}. Ensure the backend server is running on port 8000.</p>
        </div>
      )}

      <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1">
          <ControlPanel 
            config={config} 
            onUpdate={(newConfig) => setConfig({ ...config, ...newConfig })} 
          />
        </aside>

        <section className="lg:col-span-3 space-y-6">
          {/* Key Metrics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-xl group hover:border-orange-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Value at Risk (95%)</span>
                <AlertTriangle className="w-4 h-4 text-orange-500/60 group-hover:text-orange-500 transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-black text-slate-200">
                  {result ? (result.metrics.VaR95 * 100).toFixed(2) : '--'}%
                </div>
                <span className="text-[10px] text-slate-600 font-bold uppercase">Estimated</span>
              </div>
            </div>

            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-xl group hover:border-red-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Expected Shortfall</span>
                <TrendingUp className="w-4 h-4 text-red-500/60 group-hover:text-red-500 transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-black text-slate-200">
                  {result ? (result.metrics.CVaR95 * 100).toFixed(2) : '--'}%
                </div>
                <span className="text-[10px] text-slate-600 font-bold uppercase">Calculated</span>
              </div>
            </div>

            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-xl group hover:border-blue-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Sharpe Ratio</span>
                <div className="w-4 h-4 rounded-full bg-blue-500/30 group-hover:bg-blue-500 transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-black text-slate-200">
                  {result ? result.metrics.sharpe.toFixed(2) : '--'}
                </div>
                <span className="text-[10px] text-slate-600 font-bold uppercase">Risk-Adjusted</span>
              </div>
            </div>
          </div>

          {/* Charts Area */}
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-2xl h-[450px]">
              {result ? (
                <ConfidenceBandChart data={result.paths} />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-600 animate-pulse">
                  Initialising Projection Engine...
                </div>
              )}
            </div>

            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-2xl h-[450px]">
              {result ? (
                <DistributionHistogram 
                  data={result.histogram} 
                  var95={result.metrics.var_threshold} 
                />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-600 animate-pulse">
                  Initialising Distribution Histogram...
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-16 pt-8 border-t border-slate-900 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] text-center pb-8">
        Monte Carlo Portfolio Risk Simulation Dashboard &copy; 2026 · Data Science Portfolio Plan
      </footer>
    </div>
  )
}

export default App
