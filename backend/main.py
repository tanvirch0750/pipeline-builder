from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
from collections import defaultdict, deque

app = FastAPI(
    title="Pipeline Validator API",
    description="Validates pipeline structures and checks for Directed Acyclic Graphs",
    version="1.0.0"
)

# CORS middleware for frontend-backend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class NodeData(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Optional[Dict] = {}

class EdgeData(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None

class Pipeline(BaseModel):
    nodes: List[NodeData]
    edges: List[EdgeData]

class ValidationResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool
    node_types: Dict[str, int]
    warnings: List[str] = []
    suggestions: List[str] = []
    details: Optional[Dict] = None

def topological_sort_kahn(nodes: List[NodeData], edges: List[EdgeData]) -> tuple:
    """
    Kahn's algorithm for topological sorting.
    Returns (sorted_nodes, has_cycle, details)
    """
    if not edges:
        return ([], False, {"message": "No edges, trivially a DAG"})
    
    # Get all node IDs
    node_ids = {node.id for node in nodes}
    
    # Build adjacency list and indegree count
    graph = defaultdict(list)
    indegree = defaultdict(int)
    
    # Initialize indegree for all nodes
    for node in nodes:
        indegree[node.id] = 0
    
    # Build the graph from edges
    for edge in edges:
        if edge.source in node_ids and edge.target in node_ids:
            graph[edge.source].append(edge.target)
            indegree[edge.target] += 1
    
    # Find nodes with no incoming edges
    queue = deque([node_id for node_id in node_ids if indegree[node_id] == 0])
    sorted_order = []
    
    while queue:
        current = queue.popleft()
        sorted_order.append(current)
        
        for neighbor in graph[current]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)
    
    # Check for cycles
    has_cycle = len(sorted_order) != len(nodes)
    
    # Collect details
    details = {
        "sorted_order": sorted_order,
        "graph_size": len(nodes),
        "edge_count": len(edges),
        "has_cycle": has_cycle,
        "cycle_length": len(nodes) - len(sorted_order) if has_cycle else 0,
    }
    
    return sorted_order, has_cycle, details

def is_dag(nodes: List[NodeData], edges: List[EdgeData]) -> tuple:
    """Check if the pipeline forms a Directed Acyclic Graph"""
    sorted_order, has_cycle, details = topological_sort_kahn(nodes, edges)
    return not has_cycle, details

def validate_pipeline(pipeline: Pipeline) -> Dict:
    """
    Comprehensive pipeline validation with detailed analysis
    """
    nodes = pipeline.nodes
    edges = pipeline.edges
    
    # Basic counts
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Count node types
    node_types = {}
    for node in nodes:
        node_type = node.type
        node_types[node_type] = node_types.get(node_type, 0) + 1
    
    # Check for DAG
    is_valid_dag, dag_details = is_dag(nodes, edges)
    
    # Additional validations and warnings
    warnings = []
    suggestions = []
    
    # Check for disconnected nodes
    connected_node_ids = set()
    for edge in edges:
        connected_node_ids.add(edge.source)
        connected_node_ids.add(edge.target)
    
    disconnected_nodes = [node.id for node in nodes if node.id not in connected_node_ids]
    if disconnected_nodes:
        warnings.append(f"Found {len(disconnected_nodes)} disconnected node(s)")
        suggestions.append("Connect all nodes to create a valid workflow")
    
    # Check for nodes without inputs (potential start nodes)
    input_counts = defaultdict(int)
    for edge in edges:
        input_counts[edge.target] += 1
    
    start_nodes = [node.id for node in nodes if input_counts.get(node.id, 0) == 0]
    if not start_nodes:
        warnings.append("No input nodes found")
        suggestions.append("Add input nodes or ensure workflow has starting points")
    elif len(start_nodes) > 3:
        warnings.append(f"Multiple start nodes ({len(start_nodes)}) may cause confusion")
        suggestions.append("Consider consolidating start points")
    
    # Check for nodes without outputs (potential end nodes)
    output_counts = defaultdict(int)
    for edge in edges:
        output_counts[edge.source] += 1
    
    end_nodes = [node.id for node in nodes if output_counts.get(node.id, 0) == 0]
    if not end_nodes:
        warnings.append("No output nodes found")
        suggestions.append("Add output nodes to capture results")
    
    # Analyze text node variables
    text_nodes = [node for node in nodes if node.type == 'text']
    text_node_variables = {}
    for node in text_nodes:
        if node.data and 'variables' in node.data:
            variables = node.data['variables']
            if isinstance(variables, list):
                text_node_variables[node.id] = variables
    
    # Count variable connections
    variable_connections = defaultdict(set)
    for edge in edges:
        if edge.targetHandle and '-' in edge.targetHandle:
            parts = edge.targetHandle.split('-')
            if len(parts) >= 2:
                node_id = parts[0]
                variable_name = parts[1]
                variable_connections[node_id].add(variable_name)
    
    # Check for unconnected variables
    for node_id, variables in text_node_variables.items():
        if isinstance(variables, list):
            connected_vars = variable_connections.get(node_id, set())
            unconnected_vars = [v for v in variables if v not in connected_vars]
            if unconnected_vars:
                warnings.append(f"Text node '{node_id}' has {len(unconnected_vars)} unconnected variable(s)")
                suggestions.append(f"Connect inputs to {node_id}'s variables: {', '.join(unconnected_vars[:3])}{'...' if len(unconnected_vars) > 3 else ''}")
    
    # Compile results
    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_valid_dag,
        "node_types": node_types,
        "warnings": warnings,
        "suggestions": suggestions,
        "details": {
            **dag_details,
            "start_nodes": start_nodes,
            "end_nodes": end_nodes,
            "disconnected_nodes": disconnected_nodes,
            "text_node_analysis": {
                "total_text_nodes": len(text_nodes),
                "total_variables": sum(len(v) for v in text_node_variables.values() if isinstance(v, list)),
                "connected_variables": sum(len(v) for v in variable_connections.values()),
                "unconnected_variables": sum(len([v for v in vars_list if v not in variable_connections.get(node_id, set())]) 
                                           for node_id, vars_list in text_node_variables.items() if isinstance(vars_list, list)),
            }
        }
    }

@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "message": "Pipeline Validator API",
        "version": "1.0.0",
        "endpoints": {
            "GET /": "This information",
            "GET /health": "Health check",
            "POST /pipelines/parse": "Validate pipeline structure",
            "GET /pipelines/examples": "Example pipeline structures"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "pipeline-validator"}

@app.post("/pipelines/parse", response_model=ValidationResponse)
async def parse_pipeline(pipeline: Pipeline):
    """
    Validate a pipeline structure
    
    - Counts nodes and edges
    - Checks if the graph is a Directed Acyclic Graph (DAG)
    - Provides warnings and suggestions
    - Analyzes text node variables
    """
    try:
        result = validate_pipeline(pipeline)
        return ValidationResponse(**result)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Pipeline validation failed: {str(e)}"
        )

@app.get("/pipelines/examples")
async def get_examples():
    """Example pipeline structures for testing"""
    examples = {
        "valid_dag": {
            "nodes": [
                {"id": "input-1", "type": "customInput", "position": {"x": 0, "y": 0}, "data": {"inputName": "user_input"}},
                {"id": "text-1", "type": "text", "position": {"x": 200, "y": 0}, "data": {"text": "Hello {{name}}"}},
                {"id": "llm-1", "type": "llm", "position": {"x": 400, "y": 0}, "data": {"model": "gpt-4"}},
                {"id": "output-1", "type": "customOutput", "position": {"x": 600, "y": 0}, "data": {"outputName": "result"}},
            ],
            "edges": [
                {"id": "e1", "source": "input-1", "target": "text-1", "sourceHandle": "input-1-value", "targetHandle": "text-1-name"},
                {"id": "e2", "source": "text-1", "target": "llm-1", "sourceHandle": "text-1-output", "targetHandle": "llm-1-prompt"},
                {"id": "e3", "source": "llm-1", "target": "output-1", "sourceHandle": "llm-1-response", "targetHandle": "output-1-value"},
            ]
        },
        "invalid_cycle": {
            "nodes": [
                {"id": "node-1", "type": "customInput", "position": {"x": 0, "y": 0}, "data": {}},
                {"id": "node-2", "type": "llm", "position": {"x": 200, "y": 0}, "data": {}},
                {"id": "node-3", "type": "text", "position": {"x": 200, "y": 100}, "data": {}},
            ],
            "edges": [
                {"id": "e1", "source": "node-1", "target": "node-2"},
                {"id": "e2", "source": "node-2", "target": "node-3"},
                {"id": "e3", "source": "node-3", "target": "node-1"},  # Creates a cycle!
            ]
        }
    }
    
    return {"examples": examples}