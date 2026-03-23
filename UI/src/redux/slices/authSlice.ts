import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

interface AuthState {
  accessToken: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user: any | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  accessToken: localStorage.getItem("accessToken") || null, // Load from localStorage
  user: JSON.parse(localStorage.getItem("user") || "null"),
  isAuthenticated: !!localStorage.getItem("accessToken"),
};

export const fetchedAuthJson = (state: RootState) => state.auth.user;

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Store token and user info
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setAuth: (state, action: PayloadAction<{ accessToken: string; user?: any }>) => {
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;
      state.isAuthenticated = true;

      // Save to localStorage
      localStorage.setItem("accessToken", action.payload.accessToken);
      if (action.payload.user) {
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      }
    },

    // Clear token on logout
    logout: (state) => {
      state.accessToken = null;
      state.user = null;
      state.isAuthenticated = false;

      // Clear localStorage
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;