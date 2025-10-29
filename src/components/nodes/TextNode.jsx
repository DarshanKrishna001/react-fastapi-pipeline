import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import '../../styles/nodes.css';

const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data.text || '');
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 250, height: 120 });
  const textareaRef = useRef(null);

  const config = {
    title: 'Text',
    icon: '📝',
    color: '#f59e0b',
  };

  // Extract variables from text (e.g., {{variable}})
  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map(match => match[1]))];
    setVariables(uniqueVars);
  }, [text]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      const scrollHeight = textareaRef.current.scrollHeight;
      const newHeight = Math.max(120, Math.min(scrollHeight + 60, 400));
      
      const lines = text.split('\n').length;
      const maxLineLength = Math.max(...text.split('\n').map(line => line.length));
      const newWidth = Math.max(250, Math.min(maxLineLength * 8 + 40, 500));
      
      setDimensions({ width: newWidth, height: newHeight });
    }
  }, [text]);

  return (
    <div 
      className="base-node" 
      style={{ 
        borderColor: config.color,
        width: dimensions.width,
        minHeight: dimensions.height,
      }}
    >
      <div className="node-header" style={{ backgroundColor: config.color }}>
        <span className="node-icon">{config.icon}</span>
        <span className="node-title">{config.title}</span>
      </div>
      
      <div className="node-body">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="node-textarea"
          placeholder="Enter text with variables like {{input}}..."
          style={{ 
            width: '100%',
            minHeight: '80px',
            resize: 'none',
          }}
        />
      </div>

      {/* Dynamic variable handles on the left */}
      {variables.map((variable, index) => (
        <Handle
          key={`var-${variable}`}
          type="target"
          position={Position.Left}
          id={variable}
          style={{
            top: `${((index + 1) * 100) / (variables.length + 1)}%`,
            background: config.color,
          }}
          title={variable}
        />
      ))}

      {/* Output handle on the right */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{
          top: '50%',
          background: config.color,
        }}
        title="Output"
      />
    </div>
  );
};

export default TextNode;