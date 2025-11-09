// src/store/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserData {
  firstname: string;
  lastname: string;
  mailid: string;
}

interface UserState {
  isLoggedIn: boolean;
  token: string | null; // JWT token
  userData: UserData | null;
}

const initialState: UserState = {
  isLoggedIn: false,
  token: null,
  userData: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ token: string; userData: UserData }>
    ) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.userData = action.payload.userData;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      state.userData = null;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
