import { createSlice } from '@reduxjs/toolkit';
import { longestStreak } from '../dates';
import { deleteHabit } from './habitsSlice';

// Shape: { habitId: { dates: [], longest: 0 } }
const entriesSlice = createSlice({
  name: 'entries',
  initialState: {},
  reducers: {
    toggleDay(state, { payload: { habitId, date } }) {
      const dates = state[habitId]?.dates ?? [];
      const next = dates.includes(date)
        ? dates.filter((d) => d !== date)
        : [...dates, date];
      state[habitId] = { dates: next, longest: longestStreak(next) };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteHabit, (state, { payload }) => {
      delete state[payload];
    });
  },
});

export const { toggleDay } = entriesSlice.actions;
export default entriesSlice.reducer;
