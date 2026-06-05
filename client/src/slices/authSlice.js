import { createSlice } from "@reduxjs/toolkit";
import { apiSlice } from "../services/api";

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.isLoading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(apiSlice.endpoints.getCurrentUser.matchFulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = !!action.payload;
        state.isLoading = false;
      })
      .addMatcher(apiSlice.endpoints.getCurrentUser.matchRejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoading = false;
      })
      .addMatcher(apiSlice.endpoints.createSurvey.matchFulfilled, (state) => {
        if (state.user) {
          state.user.credits -= 1;
          state.user.surveysCreated += 1;
        }
      });
  }
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
