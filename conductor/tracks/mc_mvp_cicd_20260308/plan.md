# Implementation Plan: Monte Carlo Risk Simulation Dashboard MVP

## Phase 1: Core Simulation Engine (Backend) [checkpoint: a0214a2]

- [x] **Task: Setup Backend Project Structure** 7724595
    - [x] Initialize Python environment and Flask project.
    - [x] Configure dependencies (NumPy, SciPy, Flask).
- [x] **Task: Implement GBM Simulation Engine** e302cd9
    - [x] Write unit tests for Geometric Brownian Motion paths.
    - [x] Implement core GBM logic using NumPy.
    - [x] Verify 5,000+ path performance and correctness.
- [x] **Task: Implement Risk Metrics Calculations** 1a98358
    - [x] Write unit tests for VaR and CVaR calculations.
    - [x] Implement VaR (95%/99%) and CVaR logic.
    - [x] Add Sharpe Ratio and other risk metrics.
- [x] **Task: Conductor - User Manual Verification 'Phase 1: Core Simulation Engine' (Protocol in workflow.md)** a0214a2

## Phase 2: Frontend Dashboard & Visualization [checkpoint: f5dff0a]

- [x] **Task: Setup React (Vite) Frontend** 51c1858
    - [x] Initialize Vite project with TypeScript and TailwindCSS.
    - [x] Setup base layout (dark theme) and Recharts.
- [x] **Task: Build Confidence Band Chart Component** 69680a3
    - [x] Write Vitest tests for the confidence band chart.
    - [x] Implement Recharts LineChart for simulated paths and bands.
- [x] **Task: Build Distribution Histogram Component** a675d59
    - [x] Write Vitest tests for the histogram component.
    - [x] Implement Recharts BarChart/Histogram for final returns and VaR markers.
- [x] **Task: Build Parameter Control Panel** f3bf036
    - [x] Write unit tests for control states.
    - [x] Implement sliders for mu, sigma, and path counts.
- [x] **Task: Conductor - User Manual Verification 'Phase 2: Frontend Dashboard & Visualization' (Protocol in workflow.md)** f5dff0a

## Phase 3: API Integration & State Management [checkpoint: eb6e104]

- [x] **Task: Implement Flask API Endpoints** f1436d1
    - [x] Write integration tests for the /simulate endpoint.
    - [x] Create API route to handle simulation requests and return JSON data.
- [x] **Task: Frontend API & State Integration** 462dfd1
    - [x] Write tests for the API client and simulation state.
    - [x] Implement data fetching and state updates on parameter changes.
- [x] **Task: Conductor - User Manual Verification 'Phase 3: API Integration & State Management' (Protocol in workflow.md)** eb6e104

## Phase 4: CI/CD Pipeline & Deployment [checkpoint: d72ea3c]

- [x] **Task: Configure GitHub Actions** f0d9096
    - [x] Setup workflow for Python (lint, test, coverage).
    - [x] Setup workflow for Frontend (build, lint, test).
- [x] **Task: Deployment to GitHub Pages** c1856a4
    - [x] Configure `gh-pages` and deployment workflow.
    - [x] Verify live site availability.
- [x] **Task: Conductor - User Manual Verification 'Phase 4: CI/CD Pipeline & Deployment' (Protocol in workflow.md)** d72ea3c

## Phase: Review Fixes
- [x] Task: Apply review suggestions 076f9f8
