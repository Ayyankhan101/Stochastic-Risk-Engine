import { LayoutDashboard, TrendingUp, AlertTriangle, Settings2 } from 'lucide-react';

function App() {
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
              Data Science Portfolio Project · 2026
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Phase 2: Frontend Dashboard Initialized
          </span>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Controls Placeholder */}
        <aside className="lg:col-span-1 space-y-6">
          <section className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/60 backdrop-blur-sm shadow-xl">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-800/60 pb-3">
              <Settings2 className="w-5 h-5 text-blue-400" />
              <h2 className="font-semibold text-lg text-slate-200">Simulation Controls</h2>
            </div>
            
            <div className="space-y-6 py-4">
              <div className="text-center py-10 px-4 bg-slate-950/40 rounded-xl border border-dashed border-slate-800">
                <Settings2 className="w-8 h-8 text-slate-700 mx-auto mb-3" />
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Simulation parameters and controls will be implemented in Phase 2.4
                </p>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-blue-900/20 to-indigo-900/20 p-5 rounded-2xl border border-blue-500/20 shadow-lg">
            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-3">Next Milestone</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Implementing the <span className="text-blue-300 font-semibold">Confidence Band Chart</span> using Recharts and Vitest for Phase 2.2.
            </p>
          </section>
        </aside>

        {/* Main Dashboard Area */}
        <section className="lg:col-span-3 space-y-6">
          {/* Key Metrics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-xl group hover:border-orange-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Value at Risk (95%)</span>
                <AlertTriangle className="w-4 h-4 text-orange-500/60 group-hover:text-orange-500 transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-black text-slate-200">--%</div>
                <span className="text-[10px] text-slate-600 font-bold uppercase">Estimated</span>
              </div>
            </div>

            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-xl group hover:border-red-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Expected Shortfall</span>
                <TrendingUp className="w-4 h-4 text-red-500/60 group-hover:text-red-500 transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-black text-slate-200">--%</div>
                <span className="text-[10px] text-slate-600 font-bold uppercase">Calculated</span>
              </div>
            </div>

            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/60 shadow-xl group hover:border-blue-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Sharpe Ratio</span>
                <div className="w-4 h-4 rounded-full bg-blue-500/30 group-hover:bg-blue-500 transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-black text-slate-200">--</div>
                <span className="text-[10px] text-slate-600 font-bold uppercase">Risk-Adjusted</span>
              </div>
            </div>
          </div>

          {/* Chart Placeholder Area */}
          <div className="bg-slate-900/40 rounded-2xl border border-slate-800/60 shadow-2xl h-[500px] flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-50" />
            
            <div className="text-center relative z-10 p-8 max-w-sm">
              <div className="bg-slate-950 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 border border-slate-800 shadow-inner group-hover:scale-110 transition-transform duration-500">
                <TrendingUp className="w-10 h-10 text-blue-500/20 group-hover:text-blue-500 transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">Visualization Engine Initialization</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">
                The Recharts integration and confidence band visualizations are currently being configured for Phase 2.2.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-950 rounded-lg border border-slate-800 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                Implementation in Progress
              </div>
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
