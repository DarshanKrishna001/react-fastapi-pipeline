import React, { useState } from 'react';
import BaseNode from './BaseNode';

const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data.strategy || 'concat');

  const config = {
    title: 'Merge',
    icon: '🔀',
    color: '#a855f7',
    inputs: [
      { id: 'input1', label: 'Input 1' },
      { id: 'input2', label: 'Input 2' },
      { id: 'input3', label: 'Input 3' },
    ],
    outputs: [{ id: 'output', label: 'Output' }],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Strategy:</label>
        <select
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
          className="node-select"
        >
          <option value="concat">Concatenate</option>
          <option value="join">Join</option>
          <option value="merge">Merge Objects</option>
          <option value="union">Union</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default MergeNode;