import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { users: {}, currentUser: null },
  reducers: {
    register(state, { payload }) {
      state.users[payload.username] = payload.passwordHash;
      state.currentUser = payload.username;
    },
    login(state, { payload }) {
      state.currentUser = payload;
    },
    logout(state) {
      state.currentUser = null;
    },
  },
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;
