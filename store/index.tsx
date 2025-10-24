import { configureStore } from '@reduxjs/toolkit';
import canvasReducer from '@/services/slices/canvasSlice';
import historyReducer from '@/services/slices/historySlice';
import { loadFromLocalStorage } from '../utils/localStorage';

const preloadedState = loadFromLocalStorage();

export const store = configureStore({
  reducer: {
    canvas: canvasReducer,
    history: historyReducer,
  },
  preloadedState: {
    canvas: preloadedState || undefined,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
