// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import tableReducer from './tableSlice'; // make sure tableSlice.ts is in same folder

const rootReducer = combineReducers({
  table: tableReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

// helpful exported types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
