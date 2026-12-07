// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// interface LoginState {
//   isAuthenticated: boolean;
//   loading: boolean;
// }

// const initialState: LoginState = {
//   isAuthenticated: !!localStorage.getItem("token"), // survives refresh
//   loading: false,
// };

// const loginSlice = createSlice({
//   name: "login",
//   initialState,
//   reducers: {
//     setAuthenticated(state, action: PayloadAction<boolean>) {
//       state.isAuthenticated = action.payload;
//     },
//     logout(state) {
//       state.isAuthenticated = false;
//       localStorage.removeItem("token");
//     },
//   },
// });

// export const { setAuthenticated, logout } = loginSlice.actions;
// export default loginSlice.reducer;