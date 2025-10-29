import React, { useState } from 'react';
import BaseNode from './BaseNode';

const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data.operation || 'uppercase');

  const config = {
    title: 'Transform',
    icon: '🔄',
    color: '#06b6d4',
    inputs: [{ id: 'input', label: 'Input' }],
    outputs: [{ id: 'output', label: 'Output' }],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Operation:</label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          className="node-select"
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
          <option value="capitalize">Capitalize</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default TransformNode;