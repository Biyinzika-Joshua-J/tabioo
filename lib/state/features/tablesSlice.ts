import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableT, EdgeT } from '../types';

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
    },

    updateFieldName: (state, action: PayloadAction<{ tables: TableT[] }>) => {
      state.tables = action.payload.tables;
    },

    updateFieldType: (state, action: PayloadAction<{ tables: TableT[] }>) => {
      state.tables = action.payload.tables;
    }
  }
});

export const { setTables, updateFieldName, updateFieldType, updateTableName } = tablesSlice.actions;
export default tablesSlice.reducer;
