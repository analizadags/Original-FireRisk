import { combineReducers } from "@reduxjs/toolkit";

import { countryApi } from "@src/service/countryApi/countryApi";
import appSlice from "./slice/appSlice";
import userSlice from "./slice/userSlice";
import questionSlice from "./slice/questionSlice";
import assessmentsSlice from "./slice/assessmentsSlice";
import assessmentSlice from "./slice/assessmentSlice";
import assessmentSlice_1 from "./slice/assessment_1";
import pdfSlice from "./slice/pdfSlice";
import { authApi } from "@src/service/authApi/authApi";
import { userApi } from "@src/service/userApi/userApi";
import { supportApi } from "@src/service/supportApi/supportApi";
export const rootReducer = combineReducers({
  app: appSlice,
  user: userSlice,
  assessment: assessmentSlice,
  assessment_1: assessmentSlice_1,
  assessments: assessmentsSlice,
  questions: questionSlice,
  pdf: pdfSlice,
  [authApi.reducerPath]: authApi.reducer,
  [countryApi.reducerPath]: countryApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  [supportApi.reducerPath]: supportApi.reducer,
});
export type RootState = ReturnType<typeof rootReducer>;
