
import { configureStore } from '@reduxjs/toolkit';
// import bannerReducer from '../features/Dashboard/dashboardSlice';
// import employeeReducer from "../features/Employee/employeeSlice"
// import loginReducer from "../features/Login/loginSlice"
// import eventReducer from "../features/Events/eventsSlice"
// import engageReducer from "../features/Engage/engageSlice"
// import authReducer from "./slices/authSlice";


export const store = configureStore({
  reducer: {
    // auth: authReducer,
    // login: loginReducer,
    // employee: employeeReducer,
    // event: eventReducer,
    // engage: engageReducer,
    // banner: bannerReducer

  },
});

// For TypeScript, you typically add type definitions here too:
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
