import React, { useState } from 'react';
import BaseNode from './BaseNode';

const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data.condition || 'contains');
  const [value, setValue] = useState(data.value || '');

  const config = {
    title: 'Filter',
    icon: '🔍',
    color: '#ec4899',
    inputs: [{ id: 'input', label: 'Input' }],
    outputs: [
      { id: 'passed', label: 'Passed' },
      { id: 'failed', label: 'Failed' },
    ],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Condition:</label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="node-select"
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="endsWith">Ends With</option>
          <option value="regex">Regex Match</option>
        </select>
      </div>
      <div className="node-field">
        <label>Value:</label>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="node-input"
          placeholder="Filter value..."
        />
      </div>
    </BaseNode>
  );
};

export default FilterNode;