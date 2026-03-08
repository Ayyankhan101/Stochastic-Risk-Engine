# 📊 Monte Carlo Risk Simulation Dashboard

An advanced, full-stack financial risk analysis tool that uses **Monte Carlo simulations** to project future asset price paths and calculate critical risk metrics like **Value at Risk (VaR)** and **Expected Shortfall (CVaR)**.

This project is a high-performance **Quant Analysis Engine** built to demonstrate sophisticated data modeling and interactive visualization.

---

## 🚀 Unique Features (CV-Highlights)

### 1. 📈 Live Market Data Engine
Unlike static simulators, this project integrates with the **Yahoo Finance API (`yfinance`)** to fetch real-time market data for any stock, crypto, or commodity. 
- Automatically calculates **Annualized Drift (μ)** and **Volatility (σ)** from the last 365 days of price action.
- Supports **Stocks** (AAPL, NVDA), **Crypto** (BTC, ETH), and **Commodities** (Gold, Silver, Oil).

### 2. ⚡ Historical Stress Testing (Market Regimes)
Engineered a custom "Regime Engine" that allows users to stress-test assets against famous historical financial crises:
- **2008 Financial Crisis Overlay**
- **2020 COVID Crash Overlay**
- **Dot-com Bubble Simulation**
- **Bull Market Projection**
*Simulates how current assets would behave under extreme historical volatility shocks.*

### 3. 🛡️ Advanced Risk Metrics
Calculates quantitative risk indicators in real-time:
- **VaR (95%):** The potential loss over a time horizon with 95% confidence.
- **CVaR (Expected Shortfall):** The average loss in the worst 5% of cases (capturing "Tail Risk").
- **Sharpe Ratio:** Risk-adjusted return calculation.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8 (Beta), Recharts (Advanced Data Viz), Tailwind CSS 4.
- **Backend:** Python (Flask), NumPy (Numerical simulation logic), SciPy, yfinance.
- **Simulation Logic:** Geometric Brownian Motion (GBM) with customizable drift and volatility.

---

## ⚙️ Setup & Installation

### Quick Start
I've included a unified startup script that handles both the backend and frontend simultaneously.

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd Monte_Carlo_algo

# 2. Start the entire project
./run.sh
```

### Manual Setup

#### Backend (Python)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

#### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

---

## 📂 Project Structure

- `/backend`: Flask API containing the core Monte Carlo simulation and risk metric algorithms.
- `/frontend`: React dashboard with interactive charts and a live market watchlist.
- `run.sh`: Unified management script for cross-platform startup and port cleanup.

---

## 🧪 Testing
- **Backend:** `pytest`
- **Frontend:** `vitest`

```bash
# Run backend tests
cd backend && pytest

# Run frontend tests
cd frontend && npm test
```

---

*Project developed as part of a Quantitative Finance & Data Engineering portfolio.*
