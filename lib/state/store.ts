import { configureStore } from '@reduxjs/toolkit';
import userSlice from './features/userSlice';
import tablesSlice from './features/tablesSlice';
import edgesSlice from './features/edgesSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      user: userSlice,
      tables: tablesSlice,
      edges: edgesSlice
    }
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
