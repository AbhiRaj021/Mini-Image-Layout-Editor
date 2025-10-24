import { createSlice } from '@reduxjs/toolkit';
import { MAX_HISTORY_SIZE } from '../../utils/constants';

const initialState = {
  past: [],
  present: null,
  future: [],
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    saveToHistory: (state, action) => {
      if (state.present) {
        state.past.push(state.present);
        if (state.past.length > MAX_HISTORY_SIZE) {
          state.past.shift();
        }
      }
      state.present = action.payload;
      state.future = [];
    },

    undo: (state) => {
      if (state.past.length === 0) return;
      const previous = state.past.pop();
      if (state.present) {
        state.future.unshift(state.present);
      }
      state.present = previous !== undefined ? previous : null;
    },

    redo: (state) => {
      if (state.future.length === 0) return;
      const next = state.future.shift();
      if (state.present) {
        state.past.push(state.present);
      }
      state.present = next !== undefined ? next : null;
    },

    clearHistory: (state) => {
      state.past = [];
      state.future = [];
      state.present = null;
    },

    setInitialHistory: (state, action) => {
      state.present = action.payload;
      state.past = [];
      state.future = [];
    },
  },
});

export const { saveToHistory, undo, redo, clearHistory, setInitialHistory } = historySlice.actions;
export default historySlice.reducer;
