from fastapi import APIRouter, HTTPException
from app.models.pipeline import PipelineRequest, PipelineResponse
from app.services.dag_service import DAGService
import traceback
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/parse", response_model=PipelineResponse)
async def parse_pipeline(pipeline: PipelineRequest):
    """
    Parse the pipeline and return analysis
    
    Args:
        pipeline: PipelineRequest containing nodes and edges
        
    Returns:
        PipelineResponse with num_nodes, num_edges, and is_dag
    """
    try:
        # Convert Pydantic models to dictionaries
        nodes = [node.model_dump() for node in pipeline.nodes]
        edges = [edge.model_dump() for edge in pipeline.edges]
        
        logger.info(f"Received {len(nodes)} nodes and {len(edges)} edges")
        logger.info(f"Nodes: {nodes}")
        logger.info(f"Edges: {edges}")
        
        # Calculate number of nodes and edges
        num_nodes = len(nodes)
        num_edges = len(edges)
        
        # Check if it's a DAG
        is_dag = DAGService.is_dag(nodes, edges)
        
        logger.info(f"Analysis: nodes={num_nodes}, edges={num_edges}, is_dag={is_dag}")
        
        return PipelineResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_dag
        )
    
    except Exception as e:
        logger.error(f"Error in parse_pipeline: {str(e)}")
        logger.error(traceback.format_exc())
        raise HTTPException(
            status_code=500, 
            detail=f"Internal server error: {str(e)}"
        )

@router.post("/analyze")
async def analyze_pipeline(pipeline: PipelineRequest):
    """
    Get detailed analysis of the pipeline
    
    Args:
        pipeline: PipelineRequest containing nodes and edges
        
    Returns:
        Detailed graph information
    """
    try:
        nodes = [node.model_dump() for node in pipeline.nodes]
        edges = [edge.model_dump() for edge in pipeline.edges]
        
        info = DAGService.get_graph_info(nodes, edges)
        
        return info
    
    except Exception as e:
        logger.error(f"Error in analyze_pipeline: {str(e)}")
        logger.error(traceback.format_exc())
        raise HTTPException(
            status_code=500, 
            detail=f"Internal server error: {str(e)}"
        )