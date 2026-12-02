import { configureStore } from "@reduxjs/toolkit";
import auth from './features/auth/context/authSlice.js'
const store = configureStore({
  reducer: {
    auth: auth,
  },
});

export default store;
