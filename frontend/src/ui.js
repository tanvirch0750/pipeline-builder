// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback, useMemo } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { createNode, NODE_REGISTRY } from './components/NodeFactory';
import { TextNode } from './nodes/textNode';
import { useTheme } from './contexts/ThemeContext';
import ContextMenu from './components/ConextMenu';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  deleteNode: state.deleteNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  updateNodeField: state.updateNodeField,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const { theme } = useTheme();

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    deleteNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    updateNodeField,
  } = useStore(selector, shallow);

  // Create node types with proper updateNodeField prop
  const nodeTypes = useMemo(
    () => ({
      customInput: (props) =>
        createNode('customInput', { ...props, updateNodeField }),
      llm: (props) => createNode('llm', { ...props, updateNodeField }),
      customOutput: (props) =>
        createNode('customOutput', { ...props, updateNodeField }),
      text: (props) =>
        createNode('text', {
          ...props,
          updateNodeField,
          component: () => (
            <TextNode {...props} updateNodeField={updateNodeField} />
          ),
        }),
      conditional: (props) =>
        createNode('conditional', { ...props, updateNodeField }),
      math: (props) => createNode('math', { ...props, updateNodeField }),
      api: (props) => createNode('api', { ...props, updateNodeField }),
      delay: (props) => createNode('delay', { ...props, updateNodeField }),
      logger: (props) => createNode('logger', { ...props, updateNodeField }),
    }),
    [updateNodeField]
  );

  // const getInitNodeData = (nodeID, type) => {
  //   return {
  //     id: nodeID,
  //     nodeType: type,
  //   };
  // };
  const getInitNodeData = (nodeID, type) => {
    const config = NODE_REGISTRY[type];
    const initialData = {
      id: nodeID,
      nodeType: type,
    };

    // Initialize all fields with their default values
    if (config && config.fields) {
      config.fields.forEach((field) => {
        if (field.defaultValue !== undefined) {
          initialData[field.id] =
            typeof field.defaultValue === 'function'
              ? field.defaultValue(nodeID)
              : field.defaultValue;
        }
      });
    }

    return initialData;
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(
          event.dataTransfer.getData('application/reactflow')
        );
        const type = appData?.nodeType;

        if (typeof type === 'undefined' || !type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // Context Menu Handlers
  const onNodeContextMenu = useCallback((event, node) => {
    event.preventDefault();
    const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();

    setSelectedNodeId(node.id);
    setContextMenu({
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
      nodeId: node.id,
    });
  }, []);

  const onPaneClick = useCallback(() => {
    setContextMenu(null);
    setSelectedNodeId(null);
  }, []);

  const handleDeleteNode = useCallback(() => {
    if (selectedNodeId) {
      deleteNode(selectedNodeId);
      setContextMenu(null);
      setSelectedNodeId(null);
    }
  }, [selectedNodeId, deleteNode]);

  const handleDuplicateNode = useCallback(() => {
    if (selectedNodeId) {
      const node = nodes.find((n) => n.id === selectedNodeId);
      if (node) {
        const newId = getNodeID(node.type);
        const newNode = {
          ...node,
          id: newId,
          position: {
            x: node.position.x + 50,
            y: node.position.y + 50,
          },
          data: {
            ...node.data,
            id: newId,
          },
        };
        addNode(newNode);
        setContextMenu(null);
      }
    }
  }, [selectedNodeId, nodes, getNodeID, addNode]);

  return (
    <div className="pipeline-ui-container">
      <div ref={reactFlowWrapper} className="reactflow-wrapper">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeContextMenu={onNodeContextMenu}
          onPaneClick={onPaneClick}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          snapToGrid={true}
          connectionLineType="smoothstep"
          fitView
        >
          <Background
            color={theme === 'dark' ? '#718096' : '#cbd5e0'}
            gap={gridSize}
            variant="dots"
            size={1}
          />
          <Controls className="controls" showInteractive={false} />
          <MiniMap
            className="minimap"
            nodeStrokeColor={(n) => {
              const colors = {
                customInput: 'var(--primary-blue)',
                llm: 'var(--primary-purple)',
                customOutput: 'var(--primary-red)',
                text: 'var(--primary-green)',
                conditional: 'var(--primary-orange)',
                math: 'var(--primary-indigo)',
                api: 'var(--primary-blue)',
                delay: 'var(--primary-yellow)',
                logger: 'var(--primary-gray)',
              };
              return colors[n.type] || '#ccc';
            }}
            nodeColor={(n) => {
              const colors = {
                customInput: 'rgba(66, 153, 225, 0.2)',
                llm: 'rgba(159, 122, 234, 0.2)',
                customOutput: 'rgba(245, 101, 101, 0.2)',
                text: 'rgba(72, 187, 120, 0.2)',
                conditional: 'rgba(237, 137, 54, 0.2)',
                math: 'rgba(128, 90, 213, 0.2)',
                api: 'rgba(49, 130, 206, 0.2)',
                delay: 'rgba(214, 158, 46, 0.2)',
                logger: 'rgba(113, 128, 150, 0.2)',
              };
              return colors[n.type] || '#fff';
            }}
          />
        </ReactFlow>

        {/* Context Menu */}
        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            onDelete={handleDeleteNode}
            onDuplicate={handleDuplicateNode}
            onClose={() => setContextMenu(null)}
          />
        )}
      </div>
    </div>
  );
};
