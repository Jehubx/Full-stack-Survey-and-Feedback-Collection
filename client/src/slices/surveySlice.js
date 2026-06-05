import { createSlice } from "@reduxjs/toolkit";
import { apiSlice } from "../services/api";

const initialState = {
  selectedSurvey: null,
  surveyForm: {
    title: "",
    description: "",
    category: "general",
    questions: []
  }
};

const surveySlice = createSlice({
  name: "surveys",
  initialState,
  reducers: {
    setSelectedSurvey: (state, action) => {
      state.selectedSurvey = action.payload;
    },
    setSurveyForm: (state, action) => {
      state.surveyForm = { ...state.surveyForm, ...action.payload };
    },
    addQuestion: (state, action) => {
      state.surveyForm.questions.push(action.payload);
    },
    removeQuestion: (state, action) => {
      state.surveyForm.questions = state.surveyForm.questions.filter((_, i) => i !== action.payload);
    },
    resetSurveyForm: (state) => {
      state.surveyForm = initialState.surveyForm;
    }
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(apiSlice.endpoints.getSurvey.matchFulfilled, (state, action) => {
        state.selectedSurvey = action.payload;
      })
      .addMatcher(apiSlice.endpoints.publishSurvey.matchFulfilled, (state, action) => {
        if (action.payload.survey) {
          state.selectedSurvey = action.payload.survey;
        }
      });
  }
});

export const {
  setSelectedSurvey,
  setSurveyForm,
  addQuestion,
  removeQuestion,
  resetSurveyForm
} = surveySlice.actions;

export default surveySlice.reducer;
