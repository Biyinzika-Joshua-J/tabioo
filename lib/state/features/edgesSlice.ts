import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EdgeT } from '../types';

const initialState: { edges: EdgeT[] } = {
  edges: []
};

const edgesSlice = createSlice({
  name: 'edges',
  initialState,
  reducers: {
    setTableEdges: (state, action: PayloadAction<{ edges: EdgeT[] }>) => {
      state.edges = action.payload.edges;
    }
  }
});

export const { setTableEdges } = edgesSlice.actions;
export default edgesSlice.reducer;
