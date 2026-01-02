import React, { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ContextMenu = ({ x, y, onDelete, onDuplicate, onClose }) => {
  const menuRef = useRef(null);
  const { theme } = useTheme();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{
        position: 'absolute',
        top: `${y}px`,
        left: `${x}px`,
        zIndex: 1000,
        background: theme === 'dark' ? '#2d3748' : '#ffffff',
        border: `1px solid ${theme === 'dark' ? '#4a5568' : '#e2e8f0'}`,
        borderRadius: '8px',
        boxShadow:
          theme === 'dark'
            ? '0 10px 25px rgba(0, 0, 0, 0.3)'
            : '0 10px 25px rgba(0, 0, 0, 0.1)',
        minWidth: '180px',
        overflow: 'hidden',
      }}
    >
      <div
        className="context-menu-header"
        style={{
          padding: '12px 16px',
          borderBottom: `1px solid ${theme === 'dark' ? '#4a5568' : '#e2e8f0'}`,
        }}
      >
        <div
          style={{
            fontSize: '12px',
            fontWeight: '600',
            color: theme === 'dark' ? '#a0aec0' : '#718096',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          Node Actions
        </div>
      </div>

      <div className="context-menu-items">
        <button
          onClick={onDuplicate}
          className="context-menu-item"
          style={{
            width: '100%',
            padding: '12px 16px',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            color: theme === 'dark' ? '#e2e8f0' : '#4a5568',
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.target.style.background =
              theme === 'dark' ? '#4a5568' : '#f7fafc';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'none';
          }}
        >
          <span style={{ fontSize: '16px' }}>📋</span>
          <span>Duplicate Node</span>
        </button>

        <button
          onClick={onDelete}
          className="context-menu-item"
          style={{
            width: '100%',
            padding: '12px 16px',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            color: theme === 'dark' ? '#feb2b2' : '#e53e3e',
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.target.style.background =
              theme === 'dark'
                ? 'rgba(245, 101, 101, 0.2)'
                : 'rgba(229, 62, 62, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'none';
          }}
        >
          <span style={{ fontSize: '16px' }}>🗑️</span>
          <span>Delete Node</span>
        </button>
      </div>

      <div
        className="context-menu-footer"
        style={{
          padding: '8px 16px',
          borderTop: `1px solid ${theme === 'dark' ? '#4a5568' : '#e2e8f0'}`,
          fontSize: '11px',
          color: theme === 'dark' ? '#a0aec0' : '#718096',
          textAlign: 'center',
        }}
      >
        Right-click anywhere to close
      </div>
    </div>
  );
};

export default ContextMenu;
