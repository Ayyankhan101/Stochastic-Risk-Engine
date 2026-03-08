# Initial Concept
The user wants to build a Monte Carlo Risk Simulation Dashboard based on the "Monte_Carlo_Project_Plan.docx" file.

## Summary from Document
- **Project Name:** MONTE CARLO RISK SIMULATION DASHBOARD
- **Core Goal:** A financial risk simulation engine running 5,000+ Monte Carlo paths to calculate Value at Risk (VaR) and Conditional VaR (CVaR) for multi-asset portfolios.
- **Tech Stack:** React (Frontend) and Python/Flask (Backend) with NumPy.
- **Key Features:** Interactive charts (Recharts), Geometric Brownian Motion sampling, real-time simulation controls, and automated CI/CD pipeline.

# Product Guide: Monte Carlo Risk Simulation Dashboard

## Vision
The Monte Carlo Risk Simulation Dashboard is a high-performance, professional-grade financial analysis tool designed to demonstrate core data science and software engineering competencies. It provides a visual, interactive platform for simulating portfolio risk using industry-standard probability models.

## Target Audience
- **Portfolio Reviewers:** Hiring managers and technical interviewers looking for robust implementation of financial models, clean code, and effective data visualization.

## Core Features
- **Simulation Engine:** A Python-based backend utilizing NumPy to run 5,000+ Monte Carlo paths using Geometric Brownian Motion (GBM) and Box-Muller sampling.
- **Interactive Dashboard:** A React frontend featuring dynamic charts with confidence bands, distribution histograms, and real-time simulation updates.
- **Risk Metrics:** Implementation of key financial indicators, including Value at Risk (VaR 95%/99%) and Conditional Value at Risk (CVaR/Expected Shortfall).
- **Portfolio Controls:** Intuitive UI for adjusting asset weights, volatility (sigma), and mean returns (mu) with instant simulation feedback.

## Design & Experience
- **Professional/Finance Style:** A modern, clean aesthetic tailored to the financial industry, prioritizing data density and clarity.
- **High Performance:** Optimized simulation and rendering to ensure a responsive user experience, even with large path counts.
- **Responsive Design:** A fully adaptive layout that provides a seamless experience across desktop and mobile devices.

## Success Criteria
- **Numerical Accuracy:** The simulation engine must be validated against analytical Black-Scholes approximations to ensure mathematical correctness.
