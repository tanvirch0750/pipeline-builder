import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},
  variableConnections: {}, // Reserved for: mapping {{variables}} & tracking connections between variables

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
    });
  },

  deleteNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== nodeId),
      edges: state.edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
    }));
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    const newEdges = addEdge(
      {
        ...connection,
        type: 'smoothstep',
        animated: true,
        style: {
          strokeWidth: 2,
          stroke: 'var(--border-color)',
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          height: '20px',
          width: '20px',
          color: 'var(--primary-blue)',
        },
      },
      get().edges
    );

    set({
      edges: newEdges,
    });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    console.log(`Updating node ${nodeId} field ${fieldName} to ${fieldValue}`);
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === nodeId) {
          const updatedData = {
            ...node.data,
            [fieldName]: fieldValue,
          };

          // Extract variables from text nodes
          if (fieldName === 'text' && node.type === 'text') {
            const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
            const variables = [];
            let match;
            variableRegex.lastIndex = 0;
            while ((match = variableRegex.exec(fieldValue)) !== null) {
              if (!variables.includes(match[1])) {
                variables.push(match[1]);
              }
            }
            updatedData.variables = variables;
          }

          return {
            ...node,
            data: updatedData,
          };
        }
        return node;
      }),
    }));
  },

  getPipelineData: () => {
    return {
      nodes: get().nodes,
      edges: get().edges,
    };
  },
}));
