from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Any, Optional

class Node(BaseModel):
    model_config = ConfigDict(extra='allow')
    
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]

class Edge(BaseModel):
    model_config = ConfigDict(extra='allow')
    
    id: Optional[str] = None
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None

class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool