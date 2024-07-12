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
    },

    addTableEdge: (state, action: PayloadAction<{ edges: EdgeT[] }>) => {
      // ...
    },

    removeTableEdge: (state, action: PayloadAction<{ edges: EdgeT[] }>) => {
      // ...
    }
  }
});

export const { setTableEdges } = edgesSlice.actions;
export default edgesSlice.reducer;
