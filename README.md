# 📊 BlackSwan: Advanced Quantitative Risk Engine

BlackSwan is a high-performance, full-stack financial simulation platform designed to model asset price trajectories and quantify tail-risk exposure. By leveraging **Monte Carlo methods** and **Geometric Brownian Motion (GBM)**, the engine generates 10,000+ stochastic price paths to provide a probabilistic view of future market outcomes.

The platform integrates real-time market data with historical stress-testing regimes, enabling a rigorous analysis of **Value at Risk (VaR)** and **Expected Shortfall (CVaR)** across stocks, cryptocurrencies, and commodities.

---

## 🛠️ Core Capabilities

### 🌐 Live Market Intelligence
Integrated with the **Yahoo Finance API**, the engine dynamically ingests historical price action to calibrate simulation parameters:
- **Annualized Drift (μ):** Calculated from the log-returns of the preceding 252 trading days.
- **Annualized Volatility (σ):** Derived from the standard deviation of historical returns to represent asset-specific risk.
- **Multi-Asset Support:** Native handling of Equities (AAPL, NVDA), Digital Assets (BTC, ETH), and Commodities (Gold, Silver, Crude Oil).

### ⚡ Historical Stress-Testing (Regime Shifting)
The "Regime Engine" allows for the overlay of historical macroeconomic shocks onto current asset profiles. This simulates how modern portfolios would respond to systemic crises:
- **2008 Global Financial Crisis:** Implements significant negative drift and 2.5x volatility multipliers.
- **2020 Liquidity Crunch (COVID):** Simulates extreme short-term "gap-down" volatility (3.5x multiplier).
- **Dot-com Deleveraging:** Models the specific decay patterns of the early-2000s tech bubble.
- **Bull Market Projection:** Calibrates for low-volatility, consistent growth environments.

### 🛡️ Predictive Risk Analytics
The engine computes critical downside metrics beyond standard deviation:
- **Value at Risk (VaR 95%):** Quantifies the maximum expected loss at a 95% confidence level over the selected time horizon.
- **Expected Shortfall (CVaR):** Calculates the average loss in the worst 5% of outcomes, providing a more accurate measure of "Fat-Tail" risk than standard VaR.
- **Sharpe Ratio:** Evaluates the risk-adjusted return potential based on simulated trajectories.

---

## 📐 Mathematical Framework: Geometric Brownian Motion
The engine models price $S_t$ using the stochastic differential equation:
$$dS_t = \mu S_t dt + \sigma S_t dW_t$$

Where:
- $\mu$ is the drift (expected return).
- $\sigma$ is the volatility (diffusion).
- $W_t$ is a Wiener process representing random market "shocks."

The discrete-time implementation ensures that price paths follow a **log-normal distribution**, reflecting the reality that asset prices cannot fall below zero while allowing for skewed positive returns.

---

## 🏗️ Technical Architecture

### Backend (Python/Quant Stack)
- **Flask API:** High-concurrency endpoint management for simulation requests.
- **NumPy & SciPy:** Optimized vectorized computations for generating 10,000+ paths in milliseconds.
- **yfinance:** Real-time data ingestion and historical price-series processing.

### Frontend (Modern React Stack)
- **React 19 & TypeScript:** Strict-typed component architecture for reliable data handling.
- **Vite 8 & Rolldown:** Next-generation bundling for near-instant HMR and production performance.
- **Recharts:** Responsive, high-density visualization of confidence bands and distribution histograms.
- **Tailwind CSS 4:** Low-latency, utility-first styling for a specialized dark-mode dashboard.

---

## ⚙️ Installation & Deployment

### Unified Startup
The project includes a root-level management script that clears network ports and launches both environments:

```bash
chmod +x run.sh
./run.sh
```

### Manual Configuration

**Backend Environment:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

**Frontend Environment:**
```bash
cd frontend
npm install
npm run dev
```

---

## 🧪 Validation & Testing
- **Unit Testing:** Comprehensive test suites for risk metric accuracy (`pytest`) and component rendering (`vitest`).
- **Data Integrity:** Validates API responses and handles "missing data" scenarios for obscure tickers.

---

*Disclaimer: This tool is for educational and research purposes only. It is not intended as financial advice or a guarantee of future market performance.*
