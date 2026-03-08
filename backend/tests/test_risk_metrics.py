import numpy as np
import pytest
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from risk_metrics import calculate_var, calculate_cvar, calculate_sharpe_ratio

def test_calculate_var():
    """Verify VaR calculation against known values."""
    # 100 points from -1 to -100
    # Returns: -100, -99, ..., -1
    # Losses: 1, 2, ..., 100
    returns = -np.arange(1, 101)
    
    # 95th percentile loss should be 95
    var_95 = calculate_var(returns, 0.95)
    assert var_95 == 95
    
    # 99th percentile loss should be 99
    var_99 = calculate_var(returns, 0.99)
    assert var_99 == 99

def test_calculate_cvar():
    """Verify CVaR calculation (expected shortfall)."""
    # Returns: -10, -9, ..., -1
    # Losses: 1, 2, ..., 10
    returns = -np.arange(1, 11)
    
    # 80th percentile loss is 8. Tail losses are 8, 9, 10.
    # CVaR is mean of [8, 9, 10] = 9.0
    cvar_80 = calculate_cvar(returns, 0.8)
    assert cvar_80 == 9.0

def test_calculate_sharpe_ratio():
    """Verify Sharpe ratio calculation."""
    returns = np.array([0.01, 0.02, 0.03, 0.04, 0.05])
    rf = 0.01
    
    expected_mean = 0.03
    expected_std = np.std(returns)
    expected_sharpe = (expected_mean - rf) / expected_std
    
    assert np.isclose(calculate_sharpe_ratio(returns, rf), expected_sharpe)

def test_calculate_sharpe_ratio_zero_std():
    """Verify Sharpe ratio returns 0 when std is 0."""
    returns = np.array([0.05, 0.05, 0.05])
    assert calculate_sharpe_ratio(returns, 0.01) == 0.0
