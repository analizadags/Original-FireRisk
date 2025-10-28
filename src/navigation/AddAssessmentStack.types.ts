import type { NativeStackScreenProps } from "@react-navigation/native-stack";
export type AddAssessmentStackParamList = {
  SelectTypesScreen: undefined;
  SelectCountry: undefined;
  BasicDetailsAssessment: { assessmentId: string } | undefined;
  PurchaseOptions: undefined;
  LandingPage: { route: "string" } | undefined;
  QuestionStack: {} | undefined;
};
export type AddAssessmentProp =
  NativeStackScreenProps<AddAssessmentStackParamList>;

export type AddAssessmentLandingPageProp = NativeStackScreenProps<
  AddAssessmentStackParamList,
  "LandingPage"
>;
export type AddAssessmentBasicDetailsAssessmentProp = NativeStackScreenProps<
  AddAssessmentStackParamList,
  "BasicDetailsAssessment"
>;
