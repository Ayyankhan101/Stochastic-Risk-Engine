from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from simulation import simulate_gbm
from risk_metrics import calculate_var, calculate_cvar, calculate_sharpe_ratio

import yfinance as yf
import pandas as pd

app = Flask(__name__)
CORS(app)

@app.route('/ticker-info', methods=['GET'])
def get_ticker_info():
    ticker_symbol = request.args.get('ticker', 'AAPL')
    try:
        ticker = yf.Ticker(ticker_symbol)
        hist = ticker.history(period="1y")
        
        if hist.empty:
            return jsonify({"error": "Ticker not found or no data available"}), 404
            
        # Calculate daily returns
        returns = hist['Close'].pct_change().dropna()
        
        # Calculate mu (annualized mean return)
        mu = float(returns.mean() * 252)
        
        # Calculate sigma (annualized volatility)
        sigma = float(returns.std() * np.sqrt(252))
        
        # Current price
        current_price = float(hist['Close'].iloc[-1])
        
        return jsonify({
            "ticker": ticker_symbol,
            "currentPrice": current_price,
            "mu": mu,
            "sigma": sigma,
            "companyName": ticker.info.get('longName', ticker_symbol)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Market Regime Presets (Annualized)
REGIMES = {
    "standard": {"mu_adj": 0, "sigma_mult": 1.0, "label": "Standard (Historical)"},
    "2008_crisis": {"mu_adj": -0.30, "sigma_mult": 2.5, "label": "2008 Financial Crisis"},
    "2020_crash": {"mu_adj": -0.40, "sigma_mult": 3.5, "label": "2020 COVID Crash"},
    "dot_com": {"mu_adj": -0.25, "sigma_mult": 2.0, "label": "Dot-com Bubble"},
    "bull_market": {"mu_adj": 0.15, "sigma_mult": 0.8, "label": "Strong Bull Market"}
}

@app.route('/simulate', methods=['POST'])
def simulate():
    """
    Handle simulation requests.
    Expects JSON payload with S0, mu, sigma, T, n_paths, and optional regime.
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
        regime_key = data.get('regime', 'standard')
        
        # Apply Regime Adjustments
        regime = REGIMES.get(regime_key, REGIMES['standard'])
        mu_eff = mu + regime['mu_adj']
        sigma_eff = sigma * regime['sigma_mult']
        
        dt = 1/252 # Daily steps
        
        # Run simulation with effective (stressed) parameters
        paths = simulate_gbm(S0, mu_eff, sigma_eff, T, dt, n_paths)
        
        # Calculate returns for metrics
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
