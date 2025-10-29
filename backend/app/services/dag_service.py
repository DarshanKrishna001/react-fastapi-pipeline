import networkx as nx
from typing import List, Dict, Any

class DAGService:
    @staticmethod
    def is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
        """
        Check if the given nodes and edges form a Directed Acyclic Graph (DAG)
        
        Args:
            nodes: List of node dictionaries
            edges: List of edge dictionaries
            
        Returns:
            bool: True if the graph is a DAG, False otherwise
        """
        try:
            # Handle empty graph case
            if len(nodes) == 0:
                return True
            
            # Create a directed graph
            G = nx.DiGraph()
            
            # Add nodes
            for node in nodes:
                node_id = node.get('id')
                if node_id:
                    G.add_node(node_id)
            
            # Add edges
            for edge in edges:
                source = edge.get('source')
                target = edge.get('target')
                
                if source and target:
                    # Only add edge if both nodes exist
                    if source in G.nodes and target in G.nodes:
                        G.add_edge(source, target)
            
            # Check if it's a DAG
            is_dag_result = nx.is_directed_acyclic_graph(G)
            
            return is_dag_result
            
        except Exception as e:
            print(f"Error in is_dag: {str(e)}")
            # If there's an error, assume it's not a DAG
            return False
    
    @staticmethod
    def get_graph_info(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Get detailed information about the graph
        
        Args:
            nodes: List of node dictionaries
            edges: List of edge dictionaries
            
        Returns:
            dict: Graph information including cycles, if any
        """
        try:
            G = nx.DiGraph()
            
            for node in nodes:
                node_id = node.get('id')
                if node_id:
                    G.add_node(node_id)
            
            for edge in edges:
                source = edge.get('source')
                target = edge.get('target')
                if source and target and source in G.nodes and target in G.nodes:
                    G.add_edge(source, target)
            
            is_dag = nx.is_directed_acyclic_graph(G)
            
            info = {
                'num_nodes': len(nodes),
                'num_edges': len(edges),
                'is_dag': is_dag,
                'is_connected': nx.is_weakly_connected(G) if len(nodes) > 0 else False,
            }
            
            # Find cycles if not a DAG
            if not is_dag:
                try:
                    cycles = list(nx.simple_cycles(G))
                    info['cycles'] = cycles[:5]  # Limit to first 5 cycles
                except:
                    info['cycles'] = []
            
            return info
            
        except Exception as e:
            print(f"Error in get_graph_info: {str(e)}")
            return {
                'num_nodes': len(nodes),
                'num_edges': len(edges),
                'is_dag': False,
                'error': str(e)
            }