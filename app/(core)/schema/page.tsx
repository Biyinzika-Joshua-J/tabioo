'use client';
import React, { useEffect } from 'react';
import { tablesData } from '@/data/tables';
import SchemaCanvas from './SchemaCanvas';
import { useAppDispatch } from '@/lib/state/hooks';
import { setTables } from '@/lib/state/features/tablesSlice';
import { setTableEdges } from '@/lib/state/features/edgesSlice';
import { ReactFlowProvider } from 'reactflow';
import { fetchTablesInSchema } from '@/actions/schema/schema';

const SchemaCreatePage = ({
  searchParams
}: {
  searchParams: { [key: string]: string | undefined };
}) => {
  const schemaId = searchParams['id'] ?? '';

  // Once we have the ID, we want to fetch some data...
  //

  // will be fetching the data from the backend here
  // const tables: any = tablesData.initialNodes;
  const tableEdges: any = tablesData.initialEdges;

  // Add the tables and edges data to the redux store
  const dispatch = useAppDispatch();

  useEffect(() => {
    async function fetchTablesData() {
      if (schemaId) {
        const tables = await fetchTablesInSchema(schemaId);

        if (tables) {
          dispatch(setTables({ tables }));
        }
      } else {
        dispatch(setTables({ tables: [] }));
      }
    }
    fetchTablesData();

    // .. TODO: Do the same for the edges
  }, [schemaId, dispatch]);

  useEffect(() => {
    if (tableEdges) {
      // dispatch(setTables({ tables }));
      dispatch(setTableEdges({ edges: tableEdges }));
    }
  }, [tableEdges, dispatch]);

  /* 
  Add a loading indicator if the data isn't yet fetched 
    if (isLoading){
      return <div>Loading...</div>
    }
  */

  return (
    <div className="h-screen w-screen relative">
      <ReactFlowProvider>
        <SchemaCanvas tableEdges={tableEdges} />
      </ReactFlowProvider>
    </div>
  );
};

export default SchemaCreatePage;
