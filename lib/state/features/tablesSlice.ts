import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableT, EdgeT, ProviderState } from '../types';
import { useAppSelector } from '../hooks';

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
      action: PayloadAction<{ newFieldName: string; rowIdx: number; tableId: string }>
    ) => {
      const { newFieldName, rowIdx, tableId } = action.payload;
      const table = state.tables.find((table) => table.id === tableId);

      if (table && table.data.rows[rowIdx]) {
        table.data.rows[rowIdx].field = newFieldName;
      }

      // console.log(JSON.stringify(state, undefined, 2))
    },

    updateFieldType: (state, action: PayloadAction<{ tables: TableT[] }>) => {
      state.tables = action.payload.tables;
    },

    addRow: (
      state,
      action: PayloadAction<{ tableId: string; newRow: { field: string; type: string } }>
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
          rows: [{ field: 'id', type: 'bigint' }]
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
  deleteAllTables
} = tablesSlice.actions;
export default tablesSlice.reducer;
