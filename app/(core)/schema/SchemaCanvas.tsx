'use client';
import { useCallback, useEffect, useRef } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
  MarkerType,
  Node,
  useReactFlow,
  ReactFlowProvider
} from 'reactflow';

import 'reactflow/dist/style.css';
import Table from './Table';
import Toolbar from './Toolbar';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import { setTables, updateTablePosition } from '@/lib/state/features/tablesSlice';
import { setTableEdges } from '@/lib/state/features/edgesSlice';
import { ProviderState } from '@/lib/state/types';
import './styles/canvas.css';
import { updateTablePosition as changeTablePosition } from '@/actions/schema/table';
import { useSearchParams } from 'next/navigation';

const nodeTypes = {
  table: Table
};

function SchemaCanvas() {
  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';
  // @ts-ignore
  const { tables } = useAppSelector<ProviderState>((state) => state.tables);
  // @ts-ignore
  const { edges: edgesData } = useAppSelector<ProviderState>((state) => state.edges);

  const [nodes, setNodes, onNodesChange] = useNodesState(tables);
  const [edges, setEdges, onEdgesChange] = useEdgesState(edgesData);

  const reactFlowWrapper = useRef(null);

  const dispatch = useAppDispatch();

  const handleNodeDragStop = (event: any, node: Node) => {
    const tableId = node.id;
    dispatch(updateTablePosition({ tableId, position: node.position }));
    if (schemaId) {
      changeTablePosition(tableId, node.position.x, node.position.y);
    }
  };

  useEffect(() => {
    if (tables && edgesData) {
      setNodes(tables);
      setEdges(edgesData);
    }
  }, [setNodes, tables, edgesData, setEdges]);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-screen w-screen relative" ref={reactFlowWrapper}>
      <Toolbar />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onNodeDragStop={handleNodeDragStop}
      >
        <Controls />
        <Background color="#ccc" variant={BackgroundVariant.Lines} />
      </ReactFlow>
    </div>
  );
}

export default SchemaCanvas;
