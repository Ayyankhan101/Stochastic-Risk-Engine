from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from simulation import simulate_gbm
from risk_metrics import calculate_var, calculate_cvar, calculate_sharpe_ratio

app = Flask(__name__)
CORS(app)

@app.route('/simulate', methods=['POST'])
def simulate():
    """
    Handle simulation requests.
    Expects JSON payload with S0, mu, sigma, T, n_paths.
    Returns simulated paths and risk metrics.
    """
    data = request.get_json()
    
    # Validate parameters
    required_params = ['S0', 'mu', 'sigma', 'T', 'n_paths']
    if not all(p in data for p in required_params):
        return jsonify({"error": "Missing parameters"}), 400
    
    try:
        S0 = float(data['S0'])
        mu = float(data['mu'])
        sigma = float(data['sigma'])
        T = float(data['T'])
        n_paths = int(data['n_paths'])
        
        dt = 1/252 # Daily steps
        
        # Run simulation
        paths = simulate_gbm(S0, mu, sigma, T, dt, n_paths)
        
        # Calculate returns for metrics (final price / initial price - 1)
        final_returns = (paths[:, -1] / paths[:, 0]) - 1
        
        # Aggregate path data for visualization (reduce data size)
        # We'll return the mean, 5th, and 95th percentiles for each step
        mean_path = np.mean(paths, axis=0)
        lower_path = np.percentile(paths, 5, axis=0)
        upper_path = np.percentile(paths, 95, axis=0)
        
        # Formatting for Recharts
        formatted_paths = []
        for i in range(len(mean_path)):
            formatted_paths.append({
                "time": i,
                "mean": float(mean_path[i]),
                "lower": float(lower_path[i]),
                "upper": float(upper_path[i])
            })
            
        # Calculate risk metrics
        var95 = calculate_var(final_returns, 0.95)
        cvar95 = calculate_cvar(final_returns, 0.95)
        sharpe = calculate_sharpe_ratio(final_returns)
        
        # Final price distribution for histogram
        counts, bin_edges = np.histogram(paths[:, -1], bins=30)
        formatted_hist = []
        for i in range(len(counts)):
            formatted_hist.append({
                "bin": float((bin_edges[i] + bin_edges[i+1]) / 2),
                "count": int(counts[i])
            })
            
        return jsonify({
            "paths": formatted_paths,
            "histogram": formatted_hist,
            "metrics": {
                "VaR95": float(var95),
                "CVaR95": float(cvar95),
                "sharpe": float(sharpe),
                "var_threshold": float(S0 * (1 - var95)) # Price threshold for VaR
            }
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=8000)
