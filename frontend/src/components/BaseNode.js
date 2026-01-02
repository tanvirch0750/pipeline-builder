import React from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  id,
  type,
  title,
  icon,
  inputs = [],
  outputs = [],
  children,
  style = {},
  className = '',
}) => {
  const nodeStyle = {
    minWidth: 200,
    minHeight: 80,
    background: 'var(--card-bg)',
    borderRadius: 'var(--radius-lg)',
    border: '2px solid var(--card-border)',
    padding: '16px',
    color: 'var(--text-primary)',
    boxShadow: 'var(--shadow-md)',
    fontFamily: 'Inter, sans-serif',
    position: 'relative',
    transition: 'all 0.3s ease',
    ...style,
  };

  return (
    <div
      className={`base-node ${className}`}
      style={nodeStyle}
      data-testid={`node-${type}`}
    >
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-${input.id || `input-${index}`}`}
          type="target"
          position={Position.Left}
          id={input.id || `${id}-input-${index}`}
          style={{
            left: '-8px',
            top:
              input.position || `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: input.style?.background || 'var(--primary-blue)',
            width: '14px',
            height: '14px',
            border: '2px solid white',
            ...input.style,
          }}
        />
      ))}

      {/* Node Header */}
      <div className="node-header">
        <span className="node-icon">{icon}</span>
        <span className="node-title">{title}</span>
      </div>

      {/* Custom Content */}
      <div className="node-content">{children}</div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-${output.id || `output-${index}`}`}
          type="source"
          position={Position.Right}
          id={output.id || `${id}-output-${index}`}
          style={{
            right: '-8px',
            top:
              output.position ||
              `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: output.style?.background || 'var(--primary-green)',
            width: '14px',
            height: '14px',
            border: '2px solid white',
            ...output.style,
          }}
        />
      ))}
    </div>
  );
};
