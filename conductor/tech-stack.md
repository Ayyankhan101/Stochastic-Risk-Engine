# Tech Stack: Monte Carlo Risk Simulation Dashboard

## Languages & Core Frameworks
- **Backend (Python):** Flask — A lightweight and flexible Python framework for serving simulation results and handling API requests.
- **Frontend (TypeScript/React):** React (Vite) — A modern, high-performance UI library paired with Vite for rapid development and a robust, type-safe development experience.

## Mathematical & Numerical Engine
- **NumPy:** Used for efficient vectorized calculations and random number generation (Geometric Brownian Motion).
- **SciPy:** Leveraged for advanced statistical distributions and risk metric calculations (e.g., VaR and CVaR percentiles).

## Data Visualization & Styling
- **Recharts:** A composable, SVG-based charting library for React to create interactive confidence bands and histograms.
- **TailwindCSS:** A utility-first CSS framework for building a professional, custom, and responsive design with minimal effort.

## Development & Deployment
- **Vite:** Next-generation frontend tooling for a fast development server and optimized production builds.
- **Vitest & React Testing Library:** Modern testing framework for the React frontend.
- **Pytest:** Testing framework for the Python backend with coverage reporting.
- **GitHub Actions:** CI/CD pipeline for automated linting and testing.
- **gh-pages:** Deployment tool for hosting the frontend on GitHub Pages.
- **Python-dotenv:** For managing environment variables.
- **Gunicorn:** A production-ready WSGI server for the Flask backend.
