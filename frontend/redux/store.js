import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      tasks: tasksReducer,
    },
  });
