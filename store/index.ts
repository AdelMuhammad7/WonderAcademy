import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import educationalReducer from './slices/educationalSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    educational: educationalReducer,


  },
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
