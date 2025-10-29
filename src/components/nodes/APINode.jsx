import React, { useState } from 'react';
import BaseNode from './BaseNode';

const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data.method || 'GET');
  const [endpoint, setEndpoint] = useState(data.endpoint || '');

  const config = {
    title: 'API Call',
    icon: '🌐',
    color: '#14b8a6',
    inputs: [
      { id: 'url', label: 'URL' },
      { id: 'body', label: 'Body' },
    ],
    outputs: [
      { id: 'response', label: 'Response' },
      { id: 'error', label: 'Error' },
    ],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Method:</label>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="node-select"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
      </div>
      <div className="node-field">
        <label>Endpoint:</label>
        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          className="node-input"
          placeholder="/api/endpoint"
        />
      </div>
    </BaseNode>
  );
};

export default APINode;