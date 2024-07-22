'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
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
import { retreiveSharedLinkDetails, updateViewCount } from '@/actions/schema/share';
import { updateSharedStatus } from '@/lib/state/features/sharedSlice';
import InvalidLink from './InvalidLink';
import { useSession } from 'next-auth/react';
import { checkIfCurrentUserIsSchemaOwner } from '@/actions/schema/schema';
import CantViewSchema from './CantViewSchema';

const nodeTypes = {
  table: Table
};

function SchemaCanvas() {
  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';
  const shared = searchParams.get('shared') ?? '';
  const { status: authStatus } = useSession();

  const [isValidShareLink, setIsValidShareLink] = useState(true);
  const [hasPermissionToViewSchema, setHasPermissionToViewSchema] = useState(true);

  // @ts-ignore
  const sharedState: any = useAppSelector<ProviderState>((state) => state.shared);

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

    if (sharedState.shared) {
      if (schemaId && sharedState.canEdit) {
        changeTablePosition(tableId, node.position.x, node.position.y);
      }
    } else {
      if (schemaId) {
        changeTablePosition(tableId, node.position.x, node.position.y);
      }
    }
  };

  useEffect(() => {
    if (tables && edgesData) {
      setNodes(tables);
      setEdges(edgesData);
    }
  }, [setNodes, tables, edgesData, setEdges]);

  useEffect(() => {
    async function updateViews() {
      if (shared) {
        updateViewCount(shared);
        const link = await retreiveSharedLinkDetails(shared);

        if (link?.canEdit) {
          dispatch(updateSharedStatus({ shared: true, canEdit: true }));
        } else if (link?.canEdit === false) {
          dispatch(updateSharedStatus({ shared: true, canEdit: false }));
        } else if (link === null) {
          console.log(link);
          setIsValidShareLink(false);
        }
      }
    }
    updateViews();
  }, [dispatch, shared]);

  useEffect(() => {
    async function checkIfUserHasPermissionToViewSchema() {
      if (schemaId && !shared) {
        if (authStatus === 'unauthenticated') {
          setHasPermissionToViewSchema(false);
          return;
        }

        // if they're authenticated - check if this schema belongs to them
        const canView = await checkIfCurrentUserIsSchemaOwner(schemaId);

        if (canView) {
          setHasPermissionToViewSchema(true);
        } else {
          setHasPermissionToViewSchema(false);
        }
      }
    }
    checkIfUserHasPermissionToViewSchema();
  }, [authStatus, schemaId, shared]);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  if (isValidShareLink === false) {
    // when the share link is invalid
    return <InvalidLink />;
  }
  if (hasPermissionToViewSchema === false) {
    // when the share link is invalid
    return <CantViewSchema />;
  }

  return (
    <>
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
    </>
  );
}

export default SchemaCanvas;
