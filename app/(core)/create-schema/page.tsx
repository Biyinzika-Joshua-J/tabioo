"use client"
import { useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
  MarkerType
} from 'reactflow';

import 'reactflow/dist/style.css';
import Table from './Table';
import Toolbar from './Toolbar';

const initialNodes = [
  { id: '1', position: { x: 10, y: 10 }, data: { name: 'Posts' }, type:'table' },
  { id: '2', position: { x: 400, y: 100 }, data: { name: 'Comments' }, type:'table' },
  { id: '3', position: { x: 850, y: 200 }, data: { name: 'Users' }, type:'table' },
];

const nodeTypes = {
  'table': Table
}



const initialEdges = [
  { id: 'e1-2', source: '1', target: '2',
    style:{borderColor:'red'},
    markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 30,
      height: 30,
      color: '#000',
  }, }, 
  { id: 'e1-3', source: '3', target: '1', markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 30,
      height: 30,
      color: '#000',
  }, },
  { id: 'e1-4', source: '3', target: '2', markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 30,
      height: 30,
      color: '#000',
  }, }
];

function Flow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback((params:any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  return (
    <div className='h-screen w-screen relative'>
    <Toolbar/>
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
    >
      <Controls />
      <Background color="#ccc" variant={BackgroundVariant.Lines} />
    </ReactFlow>
    </div>
  );
}

export default Flow