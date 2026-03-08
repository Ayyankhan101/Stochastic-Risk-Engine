import numpy as np

def simulate_gbm(S0, mu, sigma, T, dt, n_paths):
    """
    Simulate asset price paths using Geometric Brownian Motion.
    
    S(t) = S0 * exp((mu - 0.5 * sigma^2) * t + sigma * W(t))
    where W(t) is a Brownian motion.
    
    Args:
        S0 (float): Initial stock price
        mu (float): Expected annual return (drift)
        sigma (float): Annual volatility
        T (float): Time horizon in years
        dt (float): Time step in years (e.g., 1/252 for daily)
        n_paths (int): Number of paths to simulate
        
    Returns:
        np.ndarray: 2D array of shape (n_paths, n_steps)
    """
    n_steps = int(T / dt) + 1
    # Generate random shocks for all paths and all time steps at once
    Z = np.random.standard_normal((n_paths, n_steps - 1))
    
    # Calculate increments
    # S(t+dt) / S(t) = exp((mu - 0.5 * sigma^2) * dt + sigma * sqrt(dt) * Z)
    increments = np.exp((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * Z)
    
    # Cumulative product across time steps for each path
    # prepend 1s for the initial price (t=0)
    path_multipliers = np.cumprod(np.column_stack((np.ones(n_paths), increments)), axis=1)
    
    paths = S0 * path_multipliers
    return paths
