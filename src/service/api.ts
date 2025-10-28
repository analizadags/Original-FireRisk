import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query";
import { RootState } from "@src/store/rootReducer";
import { IToken, setToken } from "@src/store/slice/userSlice";
const BASE_URL = "http://localhost:3009/api/";
const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders(headers, { getState, endpoint }) {
    const token = (getState() as RootState).user.token;
    const access_token = token?.accessToken;
    console.log("🚀 ~ prepareHeaders ~ access_token:", access_token);

    if (access_token) {
      headers.set("authorization", `Bearer ${access_token}`);
    }
    headers.set("Accept-Language", "ua");
    headers.set("Accept", "application/json");
    return headers;
  },
});
export const baseQueryWithReAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  const token = (api.getState() as RootState).user.token;
  const refreshToken = token?.refreshToken;
  if (
    (result.error && result.error?.status === 401) ||
    result.error?.status === 401
  ) {
    // try to get a new token
    const refreshResult = await baseQuery("/auth/refresh", api, {
      refresh_token: refreshToken,
    });
    if (refreshResult.data) {
      api.dispatch(setToken(refreshResult.data as IToken));
      result = await baseQuery(args, api, extraOptions);
    } else {
      // api.endpoint("auth/refresh")
      //   .dispatch((tokens?.refresh_token))
      //   .catch(() => api.dispatch(loggedOut()));
    }
    // store the new token
    // retry the initial query
    return result;
  } else {
    return result; // Add this line to ensure a value is always returned
  }
};
