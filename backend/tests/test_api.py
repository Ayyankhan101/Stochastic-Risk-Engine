import pytest
import json
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_simulate_endpoint_success(client):
    """Test successful simulation request."""
    payload = {
        "S0": 100,
        "mu": 0.05,
        "sigma": 0.2,
        "T": 1.0,
        "n_paths": 100
    }
    response = client.post('/simulate', 
                           data=json.dumps(payload),
                           content_type='application/json')
    
    assert response.status_code == 200
    data = json.loads(response.data)
    
    assert "paths" in data
    assert "metrics" in data
    assert "VaR95" in data["metrics"]
    assert "CVaR95" in data["metrics"]
    assert "sharpe" in data["metrics"]

def test_simulate_endpoint_invalid_params(client):
    """Test simulation request with missing parameters."""
    payload = {
        "S0": 100
    }
    response = client.post('/simulate', 
                           data=json.dumps(payload),
                           content_type='application/json')
    
    assert response.status_code == 400

def test_simulate_endpoint_invalid_values(client):
    """Test simulation request with non-numeric parameters."""
    payload = {
        "S0": "not-a-number",
        "mu": 0.05,
        "sigma": 0.2,
        "T": 1.0,
        "n_paths": 100
    }
    response = client.post('/simulate', 
                           data=json.dumps(payload),
                           content_type='application/json')
    
    assert response.status_code == 500
