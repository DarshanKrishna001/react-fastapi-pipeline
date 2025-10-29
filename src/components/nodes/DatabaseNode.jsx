import React, { useState } from 'react';
import BaseNode from './BaseNode';

const DatabaseNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data.operation || 'query');
  const [query, setQuery] = useState(data.query || '');

  const config = {
    title: 'Database',
    icon: '🗄️',
    color: '#6366f1',
    inputs: [
      { id: 'connection', label: 'Connection' },
      { id: 'params', label: 'Parameters' },
    ],
    outputs: [
      { id: 'result', label: 'Result' },
      { id: 'error', label: 'Error' },
    ],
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
          <option value="query">Query</option>
          <option value="insert">Insert</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
        </select>
      </div>
      <div className="node-field">
        <label>Query:</label>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="node-textarea"
          placeholder="SELECT * FROM..."
          rows="3"
        />
      </div>
    </BaseNode>
  );
};

export default DatabaseNode;