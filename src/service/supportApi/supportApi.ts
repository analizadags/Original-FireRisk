import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReAuth } from "../api";

export const supportApi = createApi({
  reducerPath: "support",
  baseQuery: baseQueryWithReAuth,
  endpoints: (builder) => ({
    sendSupportMessage: builder.mutation<any, { message: string }>({
      query: (arg) => ({
        url: "/mails/support-message",
        method: "post",
        body: arg,
      }),
    }),
  }),
});
export const { useSendSupportMessageMutation } = supportApi;
