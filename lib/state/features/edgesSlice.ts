import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EdgeT, EdgeTExtended } from '../types';

const initialState: { edges: EdgeTExtended[] | EdgeT[] } = {
  edges: []
};

const edgesSlice = createSlice({
  name: 'edges',
  initialState,
  reducers: {
    setTableEdges: (state, action: PayloadAction<{ edges: EdgeT[] }>) => {
      state.edges = action.payload.edges;
    },

    addTableEdge: (state, action: PayloadAction<{ edge: EdgeTExtended }>) => {
      const { edge } = action.payload;
      state.edges.push(edge);
    },

    removeTableEdge: (state, action: PayloadAction<{ edges: EdgeT[] }>) => {
      // ...
    }
  }
});

export const { setTableEdges, addTableEdge, removeTableEdge } = edgesSlice.actions;
export default edgesSlice.reducer;
