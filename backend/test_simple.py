#!/usr/bin/env python3
import sys
import os

# Add the parent directory to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.services.dag_service import DAGService

# Test data
nodes = [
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
]

edges = [
    {
        "id": "e1",
        "source": "input-1",
        "target": "output-1"
    }
]

print("Testing DAG Service...")
print(f"Nodes: {len(nodes)}")
print(f"Edges: {len(edges)}")

is_dag = DAGService.is_dag(nodes, edges)
print(f"Is DAG: {is_dag}")

info = DAGService.get_graph_info(nodes, edges)
print(f"Graph Info: {info}")

print("\nTest completed successfully!")