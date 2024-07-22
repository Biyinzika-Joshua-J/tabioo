import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableT, EdgeT, ProviderState } from '../types';
import { useAppSelector } from '../hooks';
import { v4 as uuidv4 } from 'uuid';

const initialState: { tables: TableT[] } = {
  tables: []
};

const tablesSlice = createSlice({
  name: 'tables',
  initialState,
  reducers: {
    setTables: (state, action: PayloadAction<{ tables: TableT[] }>) => {
      state.tables = action.payload.tables;
    },

    updateTableName: (state, action: PayloadAction<{ newName: string; id: string }>) => {
      const { newName, id } = action.payload;

      const table = state.tables.find((table) => table.id === id);
      if (table) {
        table.data.name = newName;
      }

      // console.log(JSON.stringify(state, undefined, 2)) a way to view state
    },

    updateFieldName: (
      state,
      action: PayloadAction<{ newFieldName: string; rowId: string; tableId: string }>
    ) => {
      const { newFieldName, rowId, tableId } = action.payload;
      const table = state.tables.find((table) => table.id === tableId);

      const row = table?.data.rows.find((row) => row.rowId === rowId);

      if (row) {
        row.field = newFieldName;
      }
    },

    updateFieldType: (
      state,
      action: PayloadAction<{ newFieldType: string; rowId: string; tableId: string }>
    ) => {
      const { newFieldType, rowId, tableId } = action.payload;

      const table = state.tables.find((table) => table.id === tableId);

      const row = table?.data.rows.find((row) => row.rowId === rowId);

      if (row) {
        row.type = newFieldType;
      }
    },

    addTable: (state, action: PayloadAction<{ newTable: TableT }>) => {
      const { newTable } = action.payload;

      state.tables.push(newTable);
    },

    updateTablePosition: (
      state,
      action: PayloadAction<{ tableId: string; position: { x: number; y: number } }>
    ) => {
      const { tableId, position } = action.payload;

      const table = state.tables.find((table) => table.id === tableId);
      if (table) {
        table.position = position;
      }
    },

    deleteAllTables: (state) => {
      state.tables = [];
    },

    deleteTable: (state, action: PayloadAction<{ tableId: string }>) => {
      const { tableId } = action.payload;
      state.tables = state.tables.filter((table) => table.id !== tableId);
    },

    deleteRow: (state, action: PayloadAction<{ tableId: string; rowIdx: number }>) => {
      const { tableId, rowIdx } = action.payload;
      const table = state.tables.find((table) => table.id === tableId);

      if (table && rowIdx >= 0 && rowIdx < table.data.rows.length) {
        table.data.rows = table.data.rows.filter((_, index) => index !== rowIdx);
      }
    },

    addRow: (
      state,
      action: PayloadAction<{
        tableId: string;
        newRow: {
          field: string;
          type: string;
          rowId: string;
          sourceId: string;
          targetId: string;
          hasTargetHandle: boolean;
          hasSourceHandle: boolean;
          rowNumber: number;
        };
      }>
    ) => {
      const { tableId, newRow } = action.payload;
      const table = state.tables.find((table) => table.id === tableId);
      if (table) {
        table.data.rows.push({
          ...newRow
        });
      }
    },

    updateRowSourceAndTarget: (
      state,
      action: PayloadAction<{
        source: string;
        target: string;
        sourceRowId: string;
        targetRowId: string;
      }>
    ) => {
      const { source, target, sourceRowId, targetRowId } = action.payload;

      // Find source and target tables
      const sourceTable = state.tables.find((table) => table.id === source);
      const targetTable = state.tables.find((table) => table.id === target);

      // Debug logs for initial state and action payload
      // console.log('Initial state:', JSON.stringify(state.tables));
      // console.log('Action payload:', action.payload);

      if (sourceTable && targetTable) {
        // Find source and target rows
        const sourceRow = sourceTable.data.rows.find((row) => row.rowId === sourceRowId);
        const targetRow = targetTable.data.rows.find((row) => row.rowId === targetRowId);

        // Debug logs for source and target tables and rows
        // console.log('Source table:', JSON.stringify(sourceTable));
        // console.log('Target table:', JSON.stringify(targetTable));
        // console.log('Source row:', JSON.stringify(sourceRow));
        // console.log('Target row:', JSON.stringify(targetRow));

        if (targetRow) {
          // Update source and target rows
          // sourceRow.hasSourceHandle = true;
          targetRow.hasTargetHandle = true;
          // console.log('Target row updated:', JSON.stringify(targetRow));
        } else {
          console.warn('Source row or target row not found');
        }
      } else {
        console.warn('Source table or target table not found');
      }

      // Debug log for final state
      // console.log('Updated state:', JSON.stringify(state.tables));
    }
  }
});

export const {
  setTables,
  updateFieldName,
  updateFieldType,
  updateTableName,
  addRow,
  addTable,
  updateTablePosition,
  deleteAllTables,
  deleteTable,
  deleteRow,
  updateRowSourceAndTarget
} = tablesSlice.actions;
export default tablesSlice.reducer;
