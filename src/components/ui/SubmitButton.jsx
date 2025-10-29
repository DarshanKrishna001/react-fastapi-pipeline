import React, { useState } from 'react';
import { submitPipeline } from '../../services/api';

const SubmitButton = ({ nodes, edges }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    // Check if there are any nodes
    if (nodes.length === 0) {
      alert('⚠️ No nodes in pipeline!\n\nPlease add some nodes first by clicking the buttons in the toolbar.');
      return;
    }

    // Check if nodes are connected
    if (edges.length === 0) {
      const proceed = window.confirm(
        '⚠️ Warning: No connections detected!\n\n' +
        'Your nodes are not connected to each other.\n\n' +
        'To connect nodes:\n' +
        '1. Hover over a node to see the connection handles (small circles)\n' +
        '2. Click and drag from a RIGHT handle (output)\n' +
        '3. Drop on a LEFT handle (input) of another node\n\n' +
        'Do you want to submit anyway?'
      );
      
      if (!proceed) return;
    }

    setIsLoading(true);
    
    console.log('📤 Submitting pipeline with:', { nodes, edges });
    
    try {
      const response = await submitPipeline(nodes, edges);
      
      console.log('✅ Received response:', response);
      
      // Enhanced message with emoji and formatting
      const message = 
        `✅ Pipeline Analysis Complete!\n\n` +
        `📊 Statistics:\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `🔷 Number of Nodes: ${response.num_nodes}\n` +
        `🔗 Number of Edges: ${response.num_edges}\n` +
        `🎯 Is DAG: ${response.is_dag ? 'Yes ✓' : 'No ✗'}\n\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        (response.is_dag 
          ? `✨ Your pipeline is a valid Directed Acyclic Graph!\n\n` +
            `This means:\n` +
            `✓ No circular dependencies\n` +
            `✓ Tasks can be executed in order\n` +
            `✓ Pipeline is ready for execution`
          : `⚠️ Warning: Your pipeline contains cycles!\n\n` +
            `This means:\n` +
            `✗ Circular dependencies detected\n` +
            `✗ Cannot determine execution order\n` +
            `✗ Please remove cycles before execution`);
      
      alert(message);
    } catch (error) {
      console.error('❌ Submit error:', error);
      
      let errorMessage = '❌ Error submitting pipeline!\n\n';
      
      if (error.message.includes('Network Error') || error.message.includes('no response')) {
        errorMessage += 
          '🔌 Backend Connection Failed\n\n' +
          'The backend server is not responding.\n\n' +
          'Please make sure:\n' +
          '1. Backend is running: uvicorn app.main:app --reload\n' +
          '2. Backend is on port 8000\n' +
          '3. Check terminal for backend errors';
      } else {
        errorMessage += `Error: ${error.message}`;
      }
      
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate connection info
  const getConnectionInfo = () => {
    if (nodes.length === 0) return '⚠️ No nodes';
    if (edges.length === 0) return '⚠️ No connections - Nodes not connected!';
    return '✓ Pipeline connected';
  };

  const connectionInfo = getConnectionInfo();
  const isWarning = connectionInfo.includes('⚠️');

  return (
    <div style={{
      padding: '16px 20px',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      borderTop: '2px solid #cbd5e1',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px',
      boxShadow: '0 -4px 6px rgba(0, 0, 0, 0.05)',
    }}>
      {/* Stats Display */}
      <div style={{
        display: 'flex',
        gap: '15px',
        alignItems: 'center',
      }}>
        <div style={{
          padding: '8px 16px',
          background: 'white',
          borderRadius: '8px',
          border: '2px solid #e2e8f0',
          fontSize: '14px',
          fontWeight: '600',
          color: '#475569',
        }}>
          🔷 Nodes: <span style={{ color: '#667eea', fontSize: '16px' }}>{nodes.length}</span>
        </div>
        
        <div style={{
          padding: '8px 16px',
          background: 'white',
          borderRadius: '8px',
          border: edges.length === 0 ? '2px solid #fbbf24' : '2px solid #e2e8f0',
          fontSize: '14px',
          fontWeight: '600',
          color: '#475569',
        }}>
          🔗 Edges: <span style={{ 
            color: edges.length === 0 ? '#f59e0b' : '#10b981', 
            fontSize: '16px' 
          }}>{edges.length}</span>
        </div>

        <div style={{
          padding: '8px 16px',
          background: isWarning ? '#fef3c7' : '#d1fae5',
          borderRadius: '8px',
          border: isWarning ? '2px solid #fbbf24' : '2px solid #10b981',
          fontSize: '13px',
          fontWeight: '700',
          color: isWarning ? '#92400e' : '#065f46',
        }}>
          {connectionInfo}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || nodes.length === 0}
        style={{
          padding: '12px 32px',
          fontSize: '16px',
          fontWeight: '700',
          color: 'white',
          background: isLoading || nodes.length === 0
            ? '#94a3b8' 
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          borderRadius: '10px',
          cursor: isLoading || nodes.length === 0 ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
        onMouseEnter={(e) => {
          if (!isLoading && nodes.length > 0) {
            e.target.style.transform = 'translateY(-2px) scale(1.02)';
            e.target.style.boxShadow = '0 6px 12px rgba(102, 126, 234, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (!isLoading && nodes.length > 0) {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
          }
        }}
      >
        {isLoading ? '⏳ Submitting...' : '🚀 SUBMIT PIPELINE'}
      </button>
    </div>
  );
};

export default SubmitButton;