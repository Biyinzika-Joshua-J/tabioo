import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Shared = {
  shared: boolean | null;
  canEdit: boolean | null;
};

const initialState: Shared = {
  shared: null,
  canEdit: null
};

const sharedSlice = createSlice({
  name: 'shared',
  initialState,
  reducers: {
    updateSharedStatus: (
      state,
      action: PayloadAction<{ shared: boolean | null; canEdit: boolean | null }>
    ) => {
      const { shared, canEdit } = action.payload;
      state.canEdit = canEdit;
      state.shared = shared;
    }
  }
});

export const { updateSharedStatus } = sharedSlice.actions;

export default sharedSlice.reducer;
