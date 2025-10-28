import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  ICitiesReq,
  ICitiesRes,
  ICountryRes,
  IStatesRes,
} from "./countryApi.types";

export const countryApi = createApi({
  reducerPath: "countryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://countriesnow.space/api/v0.1",
    headers: {},
  }),
  endpoints: (builder) => ({
    getCountry: builder.query<ICountryRes, void>({
      query: () => `/countries`,
    }),
    getCitiesByCountry: builder.mutation<ICitiesRes, ICitiesReq>({
      query: (arg) => ({
        url: "/countries/cities",
        method: "post",
        body: arg,
      }),
    }),
    getStatesByCountry: builder.mutation<IStatesRes, ICitiesReq>({
      query: (arg) => ({
        url: "/countries/states",
        method: "post",
        body: arg,
      }),
    }),
  }),
});
export const {
  useGetCountryQuery,
  useLazyGetCountryQuery,
  useGetCitiesByCountryMutation,
  useGetStatesByCountryMutation,
} = countryApi;
