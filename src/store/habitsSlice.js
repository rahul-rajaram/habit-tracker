import { createSlice, nanoid } from '@reduxjs/toolkit';

const habitsSlice = createSlice({
  name: 'habits',
  initialState: [],
  reducers: {
    addHabit: {
      reducer: (state, { payload }) => { state.push(payload); },
      prepare: (habit) => ({ payload: { ...habit, id: nanoid() } }),
    },
    editHabit(state, { payload }) {
      const habit = state.find((h) => h.id === payload.id);
      if (habit) Object.assign(habit, payload);
    },
    deleteHabit(state, { payload }) {
      return state.filter((h) => h.id !== payload);
    },
  },
});

export const { addHabit, editHabit, deleteHabit } = habitsSlice.actions;
export default habitsSlice.reducer;
