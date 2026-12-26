import { createSlice } from '@reduxjs/toolkit';

// Shape: { username: ['first', 'week'] }
const achievementsSlice = createSlice({
  name: 'achievements',
  initialState: {},
  reducers: {
    unlock(state, { payload: { user, id } }) {
      state[user] ??= [];
      if (!state[user].includes(id)) state[user].push(id);
    },
  },
});

export const { unlock } = achievementsSlice.actions;
export default achievementsSlice.reducer;
