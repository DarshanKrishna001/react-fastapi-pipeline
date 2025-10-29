import React, { useState } from 'react';
import BaseNode from './BaseNode';

const OutputNode = ({ id, data }) => {
  const [outputName, setOutputName] = useState(data.outputName || 'output');
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const config = {
    title: 'Output',
    icon: '📤',
    color: '#ef4444',
    inputs: [{ id: 'value', label: 'Input' }],
    outputs: [],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Name:</label>
        <input
          type="text"
          value={outputName}
          onChange={(e) => setOutputName(e.target.value)}
          className="node-input"
        />
      </div>
      <div className="node-field">
        <label>Type:</label>
        <select
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
          className="node-select"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default OutputNode;