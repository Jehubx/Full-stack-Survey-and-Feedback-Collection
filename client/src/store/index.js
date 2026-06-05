import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./services/api";
import authReducer from "./slices/authSlice";
import surveyReducer from "./slices/surveySlice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    surveys: surveyReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware)
});
