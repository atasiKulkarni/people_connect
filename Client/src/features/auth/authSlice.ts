import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Permission } from "@/constants/permissions";

interface AuthUser { id: string; name: string; email: string; roles: string[] }
interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  permissions: Permission[];
}

const initialState: AuthState = { isAuthenticated: false, user: null, permissions: [] };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<{ user: AuthUser; permissions: Permission[] }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.permissions = action.payload.permissions;
    },
    clearAuth: () => initialState,
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;