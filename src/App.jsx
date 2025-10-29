import React, { useState, useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState
} from 'reactflow';

// React Flow styles (required)
import 'reactflow/dist/style.css';

import InputNode from './components/nodes/InputNode';
import OutputNode from './components/nodes/OutputNode';
import LLMNode from './components/nodes/LLMNode';
import TextNode from './components/nodes/TextNode';
import TransformNode from './components/nodes/TransformNode';
import FilterNode from './components/nodes/FilterNode';
import APINode from './components/nodes/APINode';
import DatabaseNode from './components/nodes/DatabaseNode';
import MergeNode from './components/nodes/MergeNode';

import Toolbar from './components/ui/Toolbar';
import SubmitButton from './components/ui/SubmitButton';
import './styles/canvas.css';

const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  transform: TransformNode,
  filter: FilterNode,
  api: APINode,
  database: DatabaseNode,
  merge: MergeNode,
};

const initialNodes = [];
const initialEdges = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [nodeId, setNodeId] = useState(1);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = useCallback((type) => {
    const newNode = {
      id: `${type}-${nodeId}`,
      type,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: `${type} ${nodeId}` },
    };
    setNodes((nds) => [...nds, newNode]);
    setNodeId((id) => id + 1);
  }, [nodeId, setNodes]);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Toolbar addNode={addNode} />
      <div style={{ flex: 1, position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background variant="dots" gap={12} size={1} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
      <SubmitButton nodes={nodes} edges={edges} />
    </div>
  );
}

export default App;