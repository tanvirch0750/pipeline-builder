import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const AlertDialog = ({
  title,
  icon,
  num_nodes,
  num_edges,
  is_dag,
  node_types = {},
  warnings = [],
  suggestions = [],
  message = '',
  onClose,
}) => {
  const { theme } = useTheme();

  return (
    <div className="alert-overlay">
      <div className={`alert-dialog ${theme}`}>
        {/* Header */}
        <div className="alert-header">
          <div className="alert-icon">{icon}</div>
          <div>
            <h3 className="alert-title">{title}</h3>
            <p className="alert-subtitle">Pipeline validation results</p>
          </div>
        </div>

        {/* Main Metrics */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-value">{num_nodes}</div>
            <div className="metric-label">Nodes</div>
          </div>

          <div className="metric-card">
            <div className="metric-value">{num_edges}</div>
            <div className="metric-label">Connections</div>
          </div>

          <div
            className={`metric-card highlight ${is_dag ? 'valid' : 'invalid'}`}
          >
            <div className="metric-value">{is_dag ? '✅' : '❌'}</div>
            <div className="metric-label">
              {is_dag ? 'Valid DAG' : 'Invalid DAG'}
            </div>
          </div>
        </div>

        {/* Node Types */}
        {Object.keys(node_types).length > 0 && (
          <div className="node-types-section">
            <h4 className="section-title">Node Types Breakdown</h4>
            <div className="node-types-grid">
              {Object.entries(node_types).map(([type, count]) => (
                <div key={type} className="node-type-item">
                  <span className="node-type-name">{type}</span>
                  <span className="node-type-count">{count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DAG Status */}
        <div className={`dag-status ${is_dag ? 'valid' : 'invalid'}`}>
          <div className="status-icon">{is_dag ? '✓' : '✗'}</div>
          <div className="status-content">
            <div className="status-title">
              {is_dag ? 'Valid Directed Acyclic Graph' : 'Cycle Detected'}
            </div>
            <div className="status-description">
              {message ||
                (is_dag
                  ? 'Your pipeline flows in one direction without cycles.'
                  : 'Your pipeline contains cycles which could cause infinite loops.')}
            </div>
          </div>
        </div>

        {/* Warnings & Suggestions */}
        {(warnings.length > 0 || suggestions.length > 0) && (
          <div className="feedback-section">
            {warnings.length > 0 && (
              <div className="warnings">
                <h4 className="feedback-title">
                  <span className="warning-icon">⚠️</span> Warnings
                </h4>
                <ul className="feedback-list">
                  {warnings.map((warning, index) => (
                    <li key={index}>{warning}</li>
                  ))}
                </ul>
              </div>
            )}

            {suggestions.length > 0 && (
              <div className="suggestions">
                <h4 className="feedback-title">
                  <span className="suggestion-icon">💡</span> Suggestions
                </h4>
                <ul className="feedback-list">
                  {suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="alert-actions">
          <button className="alert-button primary" onClick={onClose}>
            Continue Editing
          </button>
          <button className="alert-button secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
