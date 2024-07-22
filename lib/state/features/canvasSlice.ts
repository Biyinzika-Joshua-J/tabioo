import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: { isLoading: boolean } = {
  isLoading: true
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    updateLoadingState: (state, action: PayloadAction<{ isLoading: boolean }>) => {
      const { isLoading: newLoadingState } = action.payload;
      state.isLoading = newLoadingState;
    }
  }
});

export const { updateLoadingState } = canvasSlice.actions;
export default canvasSlice.reducer;
