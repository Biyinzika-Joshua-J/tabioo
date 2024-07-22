'use client';
import React, { useEffect } from 'react';
import { tablesData } from '@/data/tables';
import SchemaCanvas from './SchemaCanvas';
import { useAppDispatch, useAppSelector } from '@/lib/state/hooks';
import { updateLoadingState } from '@/lib/state/features/canvasSlice';

import { setTables } from '@/lib/state/features/tablesSlice';
import { setTableEdges } from '@/lib/state/features/edgesSlice';
import { ReactFlowProvider } from 'reactflow';
import { fetchTablesInSchema } from '@/actions/schema/schema';
import { fetchEdgesInSchema } from '@/actions/schema/edge';
import LoadingSchema from './LoadingSchemaSkeleton';

const SchemaCreatePage = ({
  searchParams
}: {
  searchParams: { [key: string]: string | undefined };
}) => {
  const schemaId = searchParams['id'] ?? '';

  const { isLoading: schemaIsLoading } = useAppSelector((state: any) => state.canvas);

  const dispatch = useAppDispatch();

  useEffect(() => {
    async function fetchTablesData() {
      if (schemaId) {
        dispatch(updateLoadingState({ isLoading: true }));
        const tables = await fetchTablesInSchema(schemaId);
        const edges = await fetchEdgesInSchema(schemaId);

        if (tables) {
          dispatch(setTables({ tables }));
          dispatch(updateLoadingState({ isLoading: false }));
        }

        if (edges) {
          dispatch(setTableEdges({ edges }));
          dispatch(updateLoadingState({ isLoading: false }));
        }
      } else {
        dispatch(setTables({ tables: [] }));
        dispatch(setTableEdges({ edges: [] }));
        dispatch(updateLoadingState({ isLoading: false }));
      }
    }
    fetchTablesData();

    // .. TODO: Do the same for the edges
  }, [schemaId, dispatch]);

  /* 
  Add a loading indicator if the data isn't yet fetched 
    if (isLoading){
      return <div>Loading...</div>
    }
  */

  return (
    <div className="h-screen w-screen relative">
      {schemaIsLoading && <LoadingSchema />}
      {!schemaIsLoading && (
        <ReactFlowProvider>
          <SchemaCanvas />
        </ReactFlowProvider>
      )}
    </div>
  );
};

export default SchemaCreatePage;
