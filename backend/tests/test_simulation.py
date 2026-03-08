import numpy as np
import pytest
import sys
import os

# Add parent directory to sys.path to import simulation
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from simulation import simulate_gbm

def test_simulate_gbm_shape():
    """Verify that the simulation returns the correct shape."""
    S0 = 100
    mu = 0.05
    sigma = 0.2
    T = 1.0
    dt = 1/252
    n_paths = 100
    
    paths = simulate_gbm(S0, mu, sigma, T, dt, n_paths)
    
    n_steps = int(T / dt) + 1
    assert paths.shape == (n_paths, n_steps)

def test_simulate_gbm_initial_value():
    """Verify that all paths start at the initial stock price."""
    S0 = 100
    paths = simulate_gbm(S0, 0.05, 0.2, 1.0, 1/252, 100)
    assert np.all(paths[:, 0] == S0)

def test_simulate_gbm_positive():
    """Verify that stock prices remain positive (log-normal property)."""
    S0 = 100
    paths = simulate_gbm(S0, 0.05, 0.5, 1.0, 1/252, 1000)
    assert np.all(paths > 0)

def test_simulate_gbm_drift():
    """Rough check that mean return is in the right ballpark."""
    S0 = 100
    mu = 0.1
    sigma = 0.01 # Low volatility for drift check
    T = 1.0
    dt = 1/252
    n_paths = 1000
    
    paths = simulate_gbm(S0, mu, sigma, T, dt, n_paths)
    final_prices = paths[:, -1]
    expected_mean = S0 * np.exp(mu * T)
    
    # Allow 5% margin for random sampling
    assert np.isclose(np.mean(final_prices), expected_mean, rtol=0.05)
