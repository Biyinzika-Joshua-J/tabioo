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

    addRow: (
      state,
      action: PayloadAction<{
        tableId: string;
        newRow: { field: string; type: string; rowId: string; sourceId: string; targetId: string };
      }>
    ) => {
      const { tableId, newRow } = action.payload;
      const table = state.tables.find((table) => table.id === tableId);
      if (table) {
        table.data.rows.push(newRow);
      }
    },

    addTable: (
      state,
      action: PayloadAction<{ name: string; position: { x: number; y: number } }>
    ) => {
      const { name, position } = action.payload;
      const newId = (state.tables.length + 1).toString();
      const newTable: TableT = {
        id: newId,
        position: position,
        data: {
          id: newId,
          name: name,
          rows: [
            {
              field: 'id',
              type: 'INT',
              rowId: uuidv4(),
              sourceId: `source-${uuidv4()}`,
              targetId: `target-${uuidv4()}`
            }
          ]
        },
        type: 'table'
      };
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
  deleteRow
} = tablesSlice.actions;
export default tablesSlice.reducer;
