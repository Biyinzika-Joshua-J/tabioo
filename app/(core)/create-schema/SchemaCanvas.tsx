'use client';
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
import { TableT } from '@/lib/state/types';
import { tablesData } from '@/data/tables';


const nodeTypes = {
  table: Table
};

interface Props {
    tables : TableT[];
    edges : string
}


function SchemaCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(tablesData.initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(tablesData.initialEdges);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-screen w-screen relative">
      <Toolbar />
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

export default SchemaCanvas;
