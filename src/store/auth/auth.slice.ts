/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  token: null as string | null,
  user: null as any,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.isAuthenticated = true;
      state.token = action.payload.access_token;
      state.user = action.payload.user_profile;
    },
    clearAuth(state) {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
    },
  },
});

export const { setCredentials, clearAuth } =
  authSlice.actions;
export default authSlice.reducer;
