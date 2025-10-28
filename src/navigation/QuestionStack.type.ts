import type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type QuestionStackParamList = {
  GeneralDetails: undefined;
  FireHazards: undefined;
  FireProtectionMeasures: undefined;
  FireRiskAssessmentMatrix: undefined;
  ManagementOfFireSafety: undefined;
  FireActionPlan: undefined;
  SummaryReport: undefined;
  ReportSubmitted: undefined;
  PdfViewer: undefined;
};
export type QuestionStackProp = NativeStackScreenProps<QuestionStackParamList>;
