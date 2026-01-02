import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { useTheme } from '../contexts/ThemeContext';

export const TextNode = ({ id, data, updateNodeField }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const { theme } = useTheme();

  /* -------------------- VARIABLE PARSER -------------------- */
  const parseVariables = useCallback((content) => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const unique = new Set();
    const result = [];

    let match;
    while ((match = regex.exec(content)) !== null) {
      if (!unique.has(match[1])) {
        unique.add(match[1]);
        result.push({ name: match[1] });
      }
    }
    return result;
  }, []);

  /* -------------------- TEXT CHANGE -------------------- */
  const handleTextChange = (e) => {
    const value = e.target.value;
    setText(value);

    updateNodeField?.(id, 'text', value);

    const vars = parseVariables(value);
    setVariables(vars);
    updateNodeField?.(
      id,
      'variables',
      vars.map((v) => v.name)
    );

    autoResizeTextarea();
  };

  /* -------------------- TEXTAREA AUTO RESIZE -------------------- */
  const autoResizeTextarea = useCallback(() => {
    if (!textareaRef.current) return;

    const el = textareaRef.current;
    el.style.height = 'auto';

    const min = 80;
    const max = 400;
    el.style.height = `${Math.min(Math.max(el.scrollHeight, min), max)}px`;
  }, []);

  /* -------------------- INIT -------------------- */
  useEffect(() => {
    setVariables(parseVariables(text));
    setTimeout(autoResizeTextarea, 0);
  }, []);

  /* -------------------- LEFT SIDE HANDLES -------------------- */
  const renderLeftVariableHandles = () => {
    if (!variables.length) return null;

    const startTop = 120; // below header
    const spacing = 36;

    return variables.map((v, index) => (
      <Handle
        key={v.name}
        type="target"
        position={Position.Left}
        id={`${id}-${v.name}`}
        style={{
          left: '-8px',
          top: startTop + index * spacing,
          width: '14px',
          height: '14px',
          background: theme === 'dark' ? '#9f7aea' : '#805ad5',
          border: '2px solid white',
        }}
      />
    ));
  };

  /* -------------------- PREVIEW -------------------- */
  const renderHighlightedText = () => {
    let output = text;
    variables.forEach((v) => {
      const escaped = `\\{\\{\\s*${v.name}\\s*\\}\\}`;
      output = output.replace(
        new RegExp(escaped, 'g'),
        `<span class="variable-highlight">{{${v.name}}}</span>`
      );
    });

    return <div dangerouslySetInnerHTML={{ __html: output }} />;
  };

  /* -------------------- RENDER -------------------- */
  return (
    <div
      className="text-node-container"
      style={{
        minWidth: '280px',
        background: 'var(--card-bg)',
        border: '2px solid var(--card-border)',
        borderRadius: '12px',
        padding: '16px',
        position: 'relative',
        overflow: 'visible',
      }}
    >
      {/* LEFT VARIABLE HANDLES */}
      {renderLeftVariableHandles()}

      {/* HEADER */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '16px',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
            background:
              theme === 'dark'
                ? 'rgba(72,187,120,0.1)'
                : 'rgba(56,161,105,0.1)',
          }}
        >
          📝
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Text Node</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Dynamic Variables</div>
        </div>

        <Handle
          type="source"
          position={Position.Right}
          id={`${id}-output`}
          style={{
            right: '-8px',
            top: '40px',
            width: '14px',
            height: '14px',
            background: 'var(--primary-green)',
            border: '2px solid white',
          }}
        />
      </div>

      {/* TEXT INPUT */}
      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleTextChange}
        spellCheck={false}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid var(--border-color)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '14px',
          lineHeight: 1.6,
          resize: 'none',
          background: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.05)',
          color: 'var(--text-primary)',
        }}
      />

      {/* PREVIEW */}
      {text && (
        <div
          style={{
            maxWidth: '420px',
            marginTop: '12px',
            padding: '12px',
            borderRadius: '8px',
            border: '1px dashed var(--border-color)',
            fontSize: '13px',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              opacity: 0.6,
              marginBottom: '6px',
            }}
          >
            Preview
          </div>
          {renderHighlightedText()}
        </div>
      )}
    </div>
  );
};
