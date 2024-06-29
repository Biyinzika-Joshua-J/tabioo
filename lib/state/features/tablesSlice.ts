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
    }
  }
});

export const { setTables } = tablesSlice.actions;
export default tablesSlice.reducer;
