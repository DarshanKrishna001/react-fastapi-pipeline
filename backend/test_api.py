import requests
import json

# Test data
test_data = {
    "nodes": [
        {
            "id": "input-1",
            "type": "input",
            "position": {"x": 100, "y": 100},
            "data": {"label": "Input 1"}
        },
        {
            "id": "output-1",
            "type": "output",
            "position": {"x": 300, "y": 100},
            "data": {"label": "Output 1"}
        }
    ],
    "edges": [
        {
            "id": "e1",
            "source": "input-1",
            "target": "output-1"
        }
    ]
}

# Test the API
try:
    response = requests.post(
        "http://localhost:8000/pipelines/parse",
        json=test_data,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
    
except Exception as e:
    print(f"Error: {e}")