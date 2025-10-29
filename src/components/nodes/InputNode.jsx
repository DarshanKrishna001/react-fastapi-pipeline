import React, { useState } from 'react';
import BaseNode from './BaseNode';

const InputNode = ({ id, data }) => {
  const [inputName, setInputName] = useState(data.inputName || 'input');
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const config = {
    title: 'Input',
    icon: '📥',
    color: '#10b981',
    inputs: [],
    outputs: [{ id: 'value', label: 'Output' }],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Name:</label>
        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          className="node-input"
        />
      </div>
      <div className="node-field">
        <label>Type:</label>
        <select
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
          className="node-select"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Number">Number</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default InputNode;