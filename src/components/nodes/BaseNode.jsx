import React from 'react';
import { Handle, Position } from 'reactflow';
import '../../styles/nodes.css';

const BaseNode = ({ 
  id, 
  data, 
  config,
  children 
}) => {
  const {
    title,
    inputs = [],
    outputs = [],
    color = '#3b82f6',
    icon = '📦',
  } = config;

  return (
    <div className="base-node" style={{ borderColor: color }}>
      <div className="node-header" style={{ backgroundColor: color }}>
        <span className="node-icon">{icon}</span>
        <span className="node-title">{title}</span>
      </div>
      
      <div className="node-body">
        {children}
      </div>

      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: color,
          }}
          title={input.label}
        />
      ))}

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: color,
          }}
          title={output.label}
        />
      ))}
    </div>
  );
};

export default BaseNode;