import React from 'react';

const Toolbar = ({ addNode }) => {
  const nodeTypes = [
    { type: 'input', label: 'Input', icon: '📥' },
    { type: 'output', label: 'Output', icon: '📤' },
    { type: 'llm', label: 'LLM', icon: '🤖' },
    { type: 'text', label: 'Text', icon: '📝' },
    { type: 'transform', label: 'Transform', icon: '🔄' },
    { type: 'filter', label: 'Filter', icon: '🔍' },
    { type: 'api', label: 'API', icon: '🌐' },
    { type: 'database', label: 'Database', icon: '🗄️' },
    { type: 'merge', label: 'Merge', icon: '🔀' },
  ];

  return (
    <div className="app-toolbar" style={{
      padding: '12px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
      alignItems: 'center',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    }}>
      <h3 style={{ 
        margin: 0, 
        marginRight: '20px', 
        color: 'white',
        fontSize: '18px',
        fontWeight: '600',
      }}>
        Add Nodes:
      </h3>
      {nodeTypes.map(({ type, label, icon }) => (
        <button
          key={type}
          className="toolbar-button" onClick={() => addNode(type)}
          style={{
            padding: '8px 16px',
            border: 'none',
            borderRadius: '8px',
            background: 'rgba(255, 255, 255, 0.9)',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'white';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.9)';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
          }}
        >
          <span style={{ fontSize: '16px' }}>{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
};

export default Toolbar;