import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  id: number;
  name: string;
  email: string;
}

const initialState: UserState = {
  id: 0,
  name: 'Joshua Biyinzika',
  email: 'joshua@gmail.com'
};

const tablesSlice = createSlice({
  name: 'tables',
  initialState,
  reducers: {
    setTables: (state, action: PayloadAction<UserState>) => {
      return action.payload;
    }
  }
});

export const { setTables } = tablesSlice.actions;
export default tablesSlice.reducer;
