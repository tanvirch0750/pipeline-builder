import { useState } from 'react';
import { useStore } from './store';
import { AlertDialog } from './components/AlertDialog';

export const SubmitButton = () => {
  const [loading, setLoading] = useState(false);
  const [alertData, setAlertData] = useState(null);
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      alert('⚠️ Please add at least one node to the pipeline.');
      return;
    }

    setLoading(true);

    try {
      // Prepare pipeline data
      const pipeline = {
        nodes: nodes.map((node) => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data || {},
        })),
        edges: edges.map((edge) => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle,
        })),
      };

      console.log('Submitting pipeline:', pipeline);

      // Send to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(pipeline),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Backend error (${response.status}): ${errorText}`);
      }

      const result = await response.json();

      // Show result in dialog
      setAlertData({
        title: 'Pipeline Analysis Complete',
        icon: result.is_dag ? '✅' : '⚠️',
        num_nodes: result.num_nodes,
        num_edges: result.num_edges,
        is_dag: result.is_dag,
        node_types: result.node_types || {},
        warnings: result.warnings || [],
        suggestions: result.suggestions || [],
        message: result.is_dag
          ? 'Your pipeline is a valid Directed Acyclic Graph (DAG)'
          : 'Your pipeline contains cycles and is not a valid DAG',
      });
    } catch (error) {
      console.error('Submission error:', error);

      // Fallback: Client-side validation
      const localValidation = validateLocally(nodes, edges);
      setAlertData({
        title: 'Pipeline Analysis (Offline Mode)',
        icon: '🌐',
        num_nodes: nodes.length,
        num_edges: edges.length,
        is_dag: localValidation.isDag,
        node_types: countNodeTypes(nodes),
        warnings: ['Running in offline mode', 'Backend connection failed'],
        suggestions: ['Check if backend server is running on localhost:8000'],
        message: localValidation.message,
      });
    } finally {
      setLoading(false);
    }
  };

  // Client-side DAG validation (fallback)
  const validateLocally = (nodes, edges) => {
    const graph = {};
    const indegree = {};

    nodes.forEach((node) => {
      graph[node.id] = [];
      indegree[node.id] = 0;
    });

    edges.forEach((edge) => {
      if (graph[edge.source]) {
        graph[edge.source].push(edge.target);
        indegree[edge.target] = (indegree[edge.target] || 0) + 1;
      }
    });

    // Kahn's algorithm
    const queue = [];
    Object.keys(indegree).forEach((nodeId) => {
      if (indegree[nodeId] === 0) queue.push(nodeId);
    });

    let processed = 0;
    while (queue.length > 0) {
      const current = queue.shift();
      processed++;

      (graph[current] || []).forEach((neighbor) => {
        indegree[neighbor]--;
        if (indegree[neighbor] === 0) {
          queue.push(neighbor);
        }
      });
    }

    const isDag = processed === nodes.length;

    return {
      isDag,
      message: isDag
        ? 'Valid Directed Acyclic Graph (no cycles detected)'
        : `Contains cycles (${processed} of ${nodes.length} nodes processed)`,
    };
  };

  const countNodeTypes = (nodes) => {
    const counts = {};
    nodes.forEach((node) => {
      counts[node.type] = (counts[node.type] || 0) + 1;
    });
    return counts;
  };

  const closeAlert = () => {
    setAlertData(null);
  };

  return (
    <>
      <div className="submit-container">
        <button
          className={`submit-button ${loading ? 'loading' : ''}`}
          onClick={handleSubmit}
          disabled={loading || nodes.length === 0}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Analyzing Pipeline...
            </>
          ) : (
            'Analyze Pipeline'
          )}
        </button>

        <div className="pipeline-stats">
          <span className="stat-item">{nodes.length} nodes</span>
          <span className="stat-separator">•</span>
          <span className="stat-item">{edges.length} connections</span>
          <span className="stat-separator">•</span>
          <span className="stat-item">
            {nodes.filter((n) => n.type === 'text').length} text nodes
          </span>
        </div>
      </div>

      {alertData && (
        <AlertDialog
          title={alertData.title}
          icon={alertData.icon}
          num_nodes={alertData.num_nodes}
          num_edges={alertData.num_edges}
          is_dag={alertData.is_dag}
          node_types={alertData.node_types}
          warnings={alertData.warnings}
          suggestions={alertData.suggestions}
          message={alertData.message}
          onClose={closeAlert}
        />
      )}
    </>
  );
};
