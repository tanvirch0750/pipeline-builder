import { BaseNode } from './BaseNode';

// Node Registry - All node configurations in one place
export const NODE_REGISTRY = {
  customInput: {
    title: 'Input',
    icon: '📥',
    color: 'var(--primary-blue)',
    inputs: [],
    outputs: [
      {
        id: 'value',
        position: '50%',
        style: { background: 'var(--primary-blue)' },
      },
    ],
    fields: [
      {
        id: 'inputName',
        type: 'text',
        label: 'Name',
        defaultValue: (id) => id.replace('customInput-', 'input_'),
        placeholder: 'input_name',
      },
      {
        id: 'inputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' },
          { value: 'Number', label: 'Number' },
          { value: 'Boolean', label: 'Boolean' },
          { value: 'JSON', label: 'JSON' },
        ],
      },
    ],
    hint: 'Provides data to the pipeline',
  },

  llm: {
    title: 'LLM',
    icon: '🤖',
    color: 'var(--primary-purple)',
    inputs: [
      {
        id: 'system',
        position: '33%',
        style: { background: 'var(--primary-purple)' },
      },
      {
        id: 'prompt',
        position: '66%',
        style: { background: 'var(--primary-purple)' },
      },
    ],
    outputs: [
      {
        id: 'response',
        position: '50%',
        style: { background: 'var(--primary-purple)' },
      },
    ],
    fields: [
      {
        id: 'model',
        type: 'select',
        label: 'Model',
        defaultValue: 'gpt-4',
        options: [
          { value: 'gpt-4', label: 'GPT-4' },
          { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
          { value: 'claude-3', label: 'Claude 3' },
          { value: 'llama-2', label: 'Llama 2' },
          { value: 'gemini-pro', label: 'Gemini Pro' },
        ],
      },
      {
        id: 'temperature',
        type: 'slider',
        label: 'Temperature',
        defaultValue: 0.7,
        min: 0,
        max: 1,
        step: 0.1,
      },
    ],
    hint: 'Processes text with AI',
  },

  customOutput: {
    title: 'Output',
    icon: '📤',
    color: 'var(--primary-red)',
    inputs: [
      {
        id: 'value',
        position: '50%',
        style: { background: 'var(--primary-red)' },
      },
    ],
    outputs: [],
    fields: [
      {
        id: 'outputName',
        type: 'text',
        label: 'Name',
        defaultValue: (id) => id.replace('customOutput-', 'output_'),
        placeholder: 'output_name',
      },
      {
        id: 'outputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'JSON', label: 'JSON' },
          { value: 'CSV', label: 'CSV' },
          { value: 'Image', label: 'Image' },
          { value: 'File', label: 'File' },
        ],
      },
    ],
    hint: 'Receives pipeline results',
  },

  text: {
    title: 'Text',
    icon: '📝',
    color: 'var(--primary-green)',
    inputs: [],
    outputs: [
      {
        id: 'output',
        position: '50%',
        style: { background: 'var(--primary-green)' },
      },
    ],
    customComponent: true,
    hint: 'Processes text with variables',
  },

  conditional: {
    title: 'Condition',
    icon: '⚖️',
    color: 'var(--primary-orange)',
    inputs: [
      {
        id: 'condition',
        position: '25%',
        style: { background: 'var(--primary-orange)' },
      },
      {
        id: 'ifTrue',
        position: '50%',
        style: { background: 'var(--primary-orange)' },
      },
      {
        id: 'ifFalse',
        position: '75%',
        style: { background: 'var(--primary-orange)' },
      },
    ],
    outputs: [
      {
        id: 'result',
        position: '50%',
        style: { background: 'var(--primary-orange)' },
      },
    ],
    fields: [
      {
        id: 'operator',
        type: 'select',
        label: 'Condition Type',
        defaultValue: 'equals',
        options: [
          { value: 'equals', label: 'Equals (==)' },
          { value: 'notEquals', label: 'Not Equals (!=)' },
          { value: 'greaterThan', label: 'Greater Than (>)' },
          { value: 'lessThan', label: 'Less Than (<)' },
          { value: 'greaterOrEqual', label: 'Greater or Equal (>=)' },
          { value: 'lessOrEqual', label: 'Less or Equal (<=)' },
          { value: 'contains', label: 'Contains' },
          { value: 'startsWith', label: 'Starts With' },
          { value: 'endsWith', label: 'Ends With' },
        ],
      },
      {
        id: 'valueA',
        type: 'text',
        label: 'Value A',
        defaultValue: '',
        placeholder: '{{input}} or value',
      },
      {
        id: 'valueB',
        type: 'text',
        label: 'Value B',
        defaultValue: '',
        placeholder: 'comparison value',
      },
    ],
    hint: 'Evaluates conditions and routes flow',
  },

  math: {
    title: 'Math',
    icon: '🧮',
    color: 'var(--primary-indigo)',
    inputs: [
      {
        id: 'a',
        position: '33%',
        style: { background: 'var(--primary-indigo)' },
      },
      {
        id: 'b',
        position: '66%',
        style: { background: 'var(--primary-indigo)' },
      },
    ],
    outputs: [
      {
        id: 'result',
        position: '50%',
        style: { background: 'var(--primary-indigo)' },
      },
    ],
    fields: [
      {
        id: 'operation',
        type: 'select',
        label: 'Operation',
        defaultValue: 'add',
        options: [
          { value: 'add', label: 'Add (+)' },
          { value: 'subtract', label: 'Subtract (-)' },
          { value: 'multiply', label: 'Multiply (×)' },
          { value: 'divide', label: 'Divide (÷)' },
          { value: 'power', label: 'Power (^)' },
          { value: 'sqrt', label: 'Square Root (√)' },
          { value: 'abs', label: 'Absolute Value' },
        ],
      },
      {
        id: 'valueA',
        type: 'number',
        label: 'Value A',
        defaultValue: 0,
        condition: (data) => !['sqrt', 'abs'].includes(data.operation),
      },
      {
        id: 'valueB',
        type: 'number',
        label: 'Value B',
        defaultValue: 0,
        condition: (data) => !['sqrt', 'abs'].includes(data.operation),
      },
    ],
    hint: 'Performs mathematical operations',
  },

  api: {
    title: 'API Request',
    icon: '🌐',
    color: 'var(--primary-blue)',
    inputs: [
      {
        id: 'trigger',
        position: '33%',
        style: { background: 'var(--primary-blue)' },
      },
      {
        id: 'payload',
        position: '66%',
        style: { background: 'var(--primary-blue)' },
      },
    ],
    outputs: [
      {
        id: 'response',
        position: '40%',
        style: { background: 'var(--primary-blue)' },
      },
      {
        id: 'error',
        position: '60%',
        style: { background: 'var(--primary-red)' },
      },
    ],
    fields: [
      {
        id: 'method',
        type: 'select',
        label: 'HTTP Method',
        defaultValue: 'GET',
        options: [
          { value: 'GET', label: 'GET' },
          { value: 'POST', label: 'POST' },
          { value: 'PUT', label: 'PUT' },
          { value: 'DELETE', label: 'DELETE' },
          { value: 'PATCH', label: 'PATCH' },
        ],
      },
      {
        id: 'url',
        type: 'text',
        label: 'URL Endpoint',
        defaultValue: 'https://api.example.com',
        placeholder: 'https://api.example.com/endpoint',
      },
      {
        id: 'headers',
        type: 'textarea',
        label: 'Headers (JSON)',
        defaultValue: '{"Content-Type": "application/json"}',
        placeholder: '{"Content-Type": "application/json"}',
        rows: 3,
      },
    ],
    hint: 'Makes HTTP requests to external APIs',
  },

  delay: {
    title: 'Delay',
    icon: '⏱️',
    color: 'var(--primary-yellow)',
    inputs: [
      {
        id: 'input',
        position: '50%',
        style: { background: 'var(--primary-yellow)' },
      },
    ],
    outputs: [
      {
        id: 'output',
        position: '50%',
        style: { background: 'var(--primary-yellow)' },
      },
    ],
    fields: [
      {
        id: 'delay',
        type: 'slider',
        label: 'Delay Duration',
        defaultValue: 1,
        min: 0,
        max: 10,
        step: 0.5,
        format: (value) => `${value} second${value !== 1 ? 's' : ''}`,
      },
      {
        id: 'delayType',
        type: 'select',
        label: 'Delay Type',
        defaultValue: 'fixed',
        options: [
          { value: 'fixed', label: 'Fixed Delay' },
          { value: 'random', label: 'Random Range' },
          { value: 'exponential', label: 'Exponential Backoff' },
        ],
      },
    ],
    hint: 'Adds time delays to pipeline execution',
  },

  logger: {
    title: 'Logger',
    icon: '📋',
    color: 'var(--primary-gray)',
    inputs: [
      {
        id: 'data',
        position: '50%',
        style: { background: 'var(--primary-gray)' },
      },
    ],
    outputs: [],
    fields: [
      {
        id: 'level',
        type: 'select',
        label: 'Log Level',
        defaultValue: 'info',
        options: [
          { value: 'debug', label: 'Debug' },
          { value: 'info', label: 'Info' },
          { value: 'warn', label: 'Warning' },
          { value: 'error', label: 'Error' },
          { value: 'critical', label: 'Critical' },
        ],
      },
      {
        id: 'format',
        type: 'text',
        label: 'Message Format',
        defaultValue: 'Data: {{input}}',
        placeholder: 'Format: {{input}} at {{timestamp}}',
      },
      {
        id: 'includeTimestamp',
        type: 'checkbox',
        label: 'Include Timestamp',
        defaultValue: true,
      },
      {
        id: 'destination',
        type: 'select',
        label: 'Log Destination',
        defaultValue: 'console',
        options: [
          { value: 'console', label: 'Console' },
          { value: 'file', label: 'File' },
          { value: 'database', label: 'Database' },
          { value: 'external', label: 'External Service' },
        ],
      },
    ],
    hint: 'Logs data for debugging and monitoring',
  },
};

// Field Renderer Component
const FieldRenderer = ({ field, value, onChange, data }) => {
  if (field.condition && !field.condition(data)) {
    return null;
  }

  const renderField = () => {
    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <input
            type={field.type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="node-input"
            placeholder={field.placeholder}
          />
        );

      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="node-textarea"
            placeholder={field.placeholder}
            rows={field.rows || 3}
          />
        );

      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="node-select"
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'slider':
        const displayValue = field.format ? field.format(value) : value;
        return (
          <>
            <input
              type="range"
              min={field.min}
              max={field.max}
              step={field.step}
              value={value}
              onChange={(e) => onChange(parseFloat(e.target.value))}
              className="node-slider"
            />
            <span className="slider-value">{displayValue}</span>
          </>
        );

      case 'checkbox':
        return (
          <label className="node-checkbox">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
            />
            {field.label}
          </label>
        );

      default:
        return null;
    }
  };

  return (
    <div className="form-group">
      {field.type !== 'checkbox' && <label>{field.label}</label>}
      {renderField()}
    </div>
  );
};

// Factory function to create standard nodes
export const createStandardNode = (type, props) => {
  const config = NODE_REGISTRY[type];
  if (!config) {
    console.warn(`Node type "${type}" not found in registry`);
    return null;
  }

  const { id, data = {}, updateNodeField } = props;

  return (
    <BaseNode
      id={id}
      type={type}
      title={config.title}
      icon={config.icon}
      inputs={config.inputs}
      outputs={config.outputs}
      style={{ borderColor: config.color }}
    >
      <div className={`${type}-node-content`}>
        {config.fields.map((field) => {
          const fieldValue =
            data[field.id] !== undefined
              ? data[field.id]
              : typeof field.defaultValue === 'function'
              ? field.defaultValue(id)
              : field.defaultValue;

          return (
            <FieldRenderer
              key={field.id}
              field={field}
              value={fieldValue}
              onChange={(newValue) => updateNodeField(id, field.id, newValue)}
              data={data}
            />
          );
        })}

        {config.hint && (
          <div className="node-hint">
            <span className="hint-text">{config.hint}</span>
          </div>
        )}
      </div>
    </BaseNode>
  );
};

// Factory to create any node (including custom ones)
export const createNode = (type, props) => {
  const config = NODE_REGISTRY[type];

  if (!config) {
    return (
      <BaseNode
        id={props.id}
        type={type}
        title="Unknown Node"
        icon="❓"
        style={{ borderColor: 'var(--text-tertiary)' }}
      >
        <div className="unknown-node">Node type "{type}" not found</div>
      </BaseNode>
    );
  }

  // If node has a custom component, it will be passed as component prop
  if (config.customComponent) {
    // Return the custom component (passed as prop)
    return props.component ? props.component(props) : null;
  }

  // Otherwise create standard node
  return createStandardNode(type, props);
};

// Export node types array for toolbar
export const NODE_TYPES_ARRAY = Object.entries(NODE_REGISTRY).map(
  ([type, config]) => ({
    type,
    label: config.title,
    icon: config.icon,
    color: config.color,
    hint: config.hint,
  })
);
