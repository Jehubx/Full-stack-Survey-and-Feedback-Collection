import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => "/api/current_user"
    }),
    getSurveys: builder.query({
      query: () => "/api/surveys"
    }),
    getSurvey: builder.query({
      query: (id) => `/api/surveys/${id}`
    }),
    getPublicSurvey: builder.query({
      query: (shareLink) => `/api/surveys/public/${shareLink}`
    }),
    createSurvey: builder.mutation({
      query: (survey) => ({
        url: "/api/surveys",
        method: "POST",
        body: survey
      })
    }),
    updateSurvey: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: `/api/surveys/${id}`,
        method: "PATCH",
        body: updates
      })
    }),
    publishSurvey: builder.mutation({
      query: (id) => ({
        url: `/api/surveys/${id}/publish`,
        method: "POST"
      })
    }),
    closeSurvey: builder.mutation({
      query: (id) => ({
        url: `/api/surveys/${id}/close`,
        method: "POST"
      })
    }),
    deleteSurvey: builder.mutation({
      query: (id) => ({
        url: `/api/surveys/${id}`,
        method: "DELETE"
      })
    }),
    submitResponse: builder.mutation({
      query: ({ shareLink, ...response }) => ({
        url: `/api/surveys/${shareLink}/respond`,
        method: "POST",
        body: response
      })
    }),
    getAnalytics: builder.query({
      query: (id) => `/api/surveys/${id}/analytics`
    }),
    createStripeSession: builder.mutation({
      query: () => ({
        url: "/api/stripe/checkout-session",
        method: "POST"
      })
    })
  })
});

export const {
  useGetCurrentUserQuery,
  useGetSurveysQuery,
  useGetSurveyQuery,
  useGetPublicSurveyQuery,
  useCreateSurveyMutation,
  useUpdateSurveyMutation,
  usePublishSurveyMutation,
  useCloseSurveyMutation,
  useDeleteSurveyMutation,
  useSubmitResponseMutation,
  useGetAnalyticsQuery,
  useCreateStripeSessionMutation
} = apiSlice;
