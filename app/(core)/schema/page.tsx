'use client';
import React, { useEffect } from 'react';
import { tablesData } from '@/data/tables';
import SchemaCanvas from './SchemaCanvas';
import { useAppDispatch } from '@/lib/state/hooks';
import { setTables } from '@/lib/state/features/tablesSlice';
import { setTableEdges } from '@/lib/state/features/edgesSlice';
import { ReactFlowProvider } from 'reactflow';
import { fetchTablesInSchema } from '@/actions/schema/schema';
import { fetchEdgesInSchema } from '@/actions/schema/edge';

const SchemaCreatePage = ({
  searchParams
}: {
  searchParams: { [key: string]: string | undefined };
}) => {
  const schemaId = searchParams['id'] ?? '';

  // Once we have the ID, we want to fetch some data...
  //

  // Add the tables and edges data to the redux store
  const dispatch = useAppDispatch();

  useEffect(() => {
    async function fetchTablesData() {
      if (schemaId) {
        const tables = await fetchTablesInSchema(schemaId);
        const edges = await fetchEdgesInSchema(schemaId);

        if (tables) {
          dispatch(setTables({ tables }));
        }

        if (edges) {
          dispatch(setTableEdges({ edges }));
        }
      } else {
        dispatch(setTables({ tables: [] }));
        dispatch(setTableEdges({ edges: [] }));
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
      <ReactFlowProvider>
        <SchemaCanvas />
      </ReactFlowProvider>
    </div>
  );
};

export default SchemaCreatePage;
