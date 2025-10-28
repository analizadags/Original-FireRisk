import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReAuth } from "../api";
import { UserApiTypes } from "./useApi.types";

export const userApi = createApi({
  reducerPath: "users",
  baseQuery: baseQueryWithReAuth,
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getUser: builder.query<UserApiTypes.ResGetUser, void>({
      query: () => "/users",
      providesTags: ["User"],
    }),
    editUser: builder.mutation<any, UserApiTypes.ReqEditUser>({
      query: (arg) => ({
        url: "/users",
        method: "patch",
        body: arg,
      }),
      invalidatesTags: ["User"],
    }),
    createBusiness: builder.mutation<any, UserApiTypes.ReqBusiness>({
      query: (arg) => ({
        url: "/business-accounts",
        method: "post",
        body: arg,
      }),
    }),
    editBusiness: builder.mutation<any, UserApiTypes.ReqBusiness>({
      query: (arg) => ({
        url: "/business-accounts",
        method: "patch",
        body: arg,
      }),
    }),
    getAssessmentOfUse: builder.query<any, void>({
      query: () => "/users/assessments/use",
    }),
    getAllAssessments: builder.query<any, void>({
      query: () => ({ url: "/assessments", method: "get" }),
    }),
    createAssessment: builder.mutation<any, UserApiTypes.ReqCreateAssessment>({
      query: (arg) => ({
        url: "/assessments",
        method: "post",
        body: arg,
      }),
    }),
  }),
});
export const {
  useGetUserQuery,
  useEditUserMutation,
  useCreateBusinessMutation,
  useEditBusinessMutation,
  useGetAssessmentOfUseQuery,
  useGetAllAssessmentsQuery,
  useCreateAssessmentMutation,
} = userApi;
