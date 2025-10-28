import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReAuth } from "../api";
import { AuthApiTypes } from "./authApi.types";
export const authApi = createApi({
  reducerPath: "auth",
  baseQuery: baseQueryWithReAuth,
  endpoints: (builder) => ({
    login: builder.mutation<AuthApiTypes.ResLogin, AuthApiTypes.ReqLogin>({
      query: (arg) => ({
        url: "/auth/login",
        method: "post",
        body: arg,
      }),
    }),
    register: builder.mutation<
      AuthApiTypes.ResRegister,
      AuthApiTypes.ReqRegister
    >({
      query: (arg) => ({ url: "/auth/register", method: "post", body: arg }),
    }),
    sendCode: builder.mutation<
      AuthApiTypes.ResSendCode,
      AuthApiTypes.ReqSendCode
    >({
      query: (arg) => ({
        url: "/auth/send-code",
        method: "post",
        body: arg,
      }),
    }),
    verifyCode: builder.mutation<
      AuthApiTypes.ResVerifyCode,
      AuthApiTypes.ReqVerifyCode
    >({
      query: (arg) => ({
        url: "/auth/send-code",
        method: "post",
        body: arg,
      }),
    }),
    refreshToken: builder.mutation<
      AuthApiTypes.ResRefresh,
      AuthApiTypes.ReqRefresh
    >({
      query: (arg) => ({
        url: "/auth/refresh",
        method: "post",
        body: arg,
      }),
    }),
    resetPassword: builder.mutation<
      AuthApiTypes.ResRefresh,
      AuthApiTypes.ReqRefresh
    >({
      query: (arg) => ({
        url: "/auth/reset-password",
        method: "post",
        body: arg,
      }),
    }),
  }),
});
export const {
  useLoginMutation,
  useRegisterMutation,
  useSendCodeMutation,
  useVerifyCodeMutation,
  useRefreshTokenMutation,
  useResetPasswordMutation,
} = authApi;
