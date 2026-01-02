import React from 'react';
import { DraggableNode } from './draggableNode';
import { NODE_TYPES_ARRAY } from './components/NodeFactory';

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="toolbar-header">
        <h3>Node Palette</h3>
        <p className="toolbar-subtitle">
          Drag nodes onto the canvas to build your pipeline
        </p>
      </div>

      <div className="toolbar-content">
        <div className="toolbar-section">
          <h4 className="section-title">Core Nodes</h4>
          <div className="nodes-grid">
            {NODE_TYPES_ARRAY?.map((node) => (
              <div key={node.type} className="node-palette-item">
                <DraggableNode
                  type={node.type}
                  label={node.label}
                  icon={node.icon}
                  color={node.color}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="toolbar-hint">
          <div className="hint-icon">💡</div>
          <div className="hint-text">
            <strong>Pro Tip:</strong> Use{' '}
            <code>&#123;&#123;variable_name&#125;&#125;</code> in Text nodes to
            create input handles
          </div>
        </div>
      </div>
    </div>
  );
};
