# Specification: Monte Carlo Risk Simulation Dashboard MVP

## Overview
This track implements a full-stack Monte Carlo simulation dashboard for financial risk analysis. The project consists of a Python-based simulation engine (Flask + NumPy) and a React-based interactive frontend (Vite + Recharts + TailwindCSS).

## Functional Requirements

### 1. Core Simulation Engine (Backend)
- **Algorithm:** Implement Geometric Brownian Motion (GBM) for asset price paths.
- **Sampling:** Use Box-Muller transformation or NumPy's `random.normal` for generating random shocks.
- **Paths:** Support simulating 5,000+ independent paths.
- **Risk Metrics:**
  - **Value at Risk (VaR):** Calculate 95th and 99th percentile losses.
  - **Conditional VaR (CVaR):** Calculate expected shortfall for the tail 5% of losses.
  - **Sharpe Ratio:** Calculate risk-adjusted returns based on simulated mean and volatility.

### 2. Interactive Dashboard (Frontend)
- **Visualization:**
  - **Confidence Band Chart:** Display the mean path with 5th and 95th percentile bands.
  - **Distribution Histogram:** Show the final price distribution with VaR/CVaR lines.
- **Controls:**
  - Sliders for Mean Return (mu) and Volatility (sigma).
  - Portfolio weight adjustments.
  - Simulation path count toggle (e.g., 1k, 5k, 10k).
- **Responsive Layout:** A clean, dark-themed dashboard that works on desktop and mobile.

### 3. CI/CD Pipeline
- **Automated Testing:** GitHub Actions to run Python (Pytest) and Frontend (Vitest) tests on push.
- **Linting:** Automated linting for Python (Ruff) and TypeScript (ESLint).
- **Deployment:** Automated deployment to GitHub Pages for the frontend and (optionally) a platform for the backend.

## Technical Requirements
- **Backend:** Flask, NumPy, SciPy.
- **Frontend:** React (Vite), TypeScript, Recharts, TailwindCSS.
- **Testing:** Pytest for backend, Vitest for frontend.
- **Infrastructure:** GitHub Actions, GitHub Pages.

## Acceptance Criteria
- Simulation engine validates against Black-Scholes analytical benchmarks within 0.1% error.
- UI responds to parameter changes in under 500ms for 5,000 paths.
- 100% of core simulation logic is covered by unit tests.
- CI/CD pipeline successfully builds and tests the project on every commit.
