
// import { configureStore } from '@reduxjs/toolkit';
// // import bannerReducer from '../features/Dashboard/dashboardSlice';
// // import employeeReducer from "../features/Employee/employeeSlice"
// // import loginReducer from "../features/Login/loginSlice"
// // import eventReducer from "../features/Events/eventsSlice"
// // import engageReducer from "../features/Engage/engageSlice"
// // import authReducer from "./slices/authSlice";


// export const store = configureStore({
//   reducer: {
//     // auth: authReducer,
//     // login: loginReducer,
//     // employee: employeeReducer,
//     // event: eventReducer,
//     // engage: engageReducer,
//     // banner: bannerReducer

//   },
// });

// // For TypeScript, you typically add type definitions here too:
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;


import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlice';
// import { baseApi } from "./baseApi"; // uncomment once baseApi.ts exists

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // [baseApi.reducerPath]: baseApi.reducer,
  },
  // middleware: (getDefault) => getDefault().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;