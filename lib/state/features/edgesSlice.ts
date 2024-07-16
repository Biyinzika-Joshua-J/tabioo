import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { EdgeT, EdgeTExtended } from '../types';
import { updateRowSourceAndTarget } from './tablesSlice';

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

// Async thunk to access and update state from another slice
/*
export const updateTableRow = createAsyncThunk(
  'edges/updateTablesData',
  async (params:any, { getState, dispatch }) => {
    
    dispatch(updateRowSourceAndTarget());
  }
);
*/
