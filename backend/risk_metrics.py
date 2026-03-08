import numpy as np

def calculate_var(returns, confidence_level):
    """
    Calculate Value at Risk (VaR) at a given confidence level.
    
    VaR is the threshold loss that will not be exceeded with a 
    probability equal to the confidence level.
    
    Args:
        returns (np.ndarray): Array of simulated returns
        confidence_level (float): Confidence level (e.g., 0.95 for 95% VaR)
        
    Returns:
        float: The VaR value (positive value representing loss)
    """
    # Losses are negative returns
    losses = -returns
    # Percentile of losses
    var = np.percentile(losses, confidence_level * 100, method='lower')
    return var

def calculate_cvar(returns, confidence_level):
    """
    Calculate Conditional Value at Risk (CVaR) / Expected Shortfall.
    
    CVaR is the average loss in the worst (1 - confidence_level) cases.
    
    Args:
        returns (np.ndarray): Array of simulated returns
        confidence_level (float): Confidence level (e.g., 0.95)
        
    Returns:
        float: The CVaR value (positive value representing loss)
    """
    losses = -returns
    var = calculate_var(returns, confidence_level)
    # Average of losses that are greater than or equal to VaR
    tail_losses = losses[losses >= var]
    return np.mean(tail_losses)

def calculate_sharpe_ratio(returns, risk_free_rate=0.0):
    """
    Calculate the Sharpe Ratio.
    
    (Mean Return - Risk Free Rate) / Standard Deviation of Return
    
    Args:
        returns (np.ndarray): Array of simulated returns
        risk_free_rate (float): Risk-free rate of return
        
    Returns:
        float: The Sharpe Ratio
    """
    mean_return = np.mean(returns)
    std_return = np.std(returns)
    if std_return < 1e-12:
        return 0.0
    return (mean_return - risk_free_rate) / std_return
