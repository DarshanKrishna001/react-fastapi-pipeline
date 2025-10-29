import React, { useState } from 'react';
import BaseNode from './BaseNode';

const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data.model || 'GPT-4');
  const [temperature, setTemperature] = useState(data.temperature || 0.7);

  const config = {
    title: 'LLM',
    icon: '🤖',
    color: '#8b5cf6',
    inputs: [
      { id: 'system', label: 'System' },
      { id: 'prompt', label: 'Prompt' },
    ],
    outputs: [{ id: 'response', label: 'Response' }],
  };

  return (
    <BaseNode id={id} data={data} config={config}>
      <div className="node-field">
        <label>Model:</label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="node-select"
        >
          <option value="GPT-4">GPT-4</option>
          <option value="GPT-3.5">GPT-3.5</option>
          <option value="Claude">Claude</option>
          <option value="Llama">Llama</option>
        </select>
      </div>
      <div className="node-field">
        <label>Temperature:</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          className="node-slider"
        />
        <span className="node-value">{temperature}</span>
      </div>
    </BaseNode>
  );
};

export default LLMNode;