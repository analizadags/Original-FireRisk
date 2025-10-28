import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QuestionStackParamList } from "./QuestionStack.type";

import GeneralDetails from "@src/screens/GeneralDetails/GeneralDetails";

import { useHiddenBottomTab } from "@src/hooks/useHiddenBottomTab";
import FireHazards from "@src/screens/FireHazards/FireHazards";
import FireProtectionMeasures from "@src/screens/FireProtectionMeasures/FireProtectionMeasures";
import FireRiskAssessmentMatrix from "@src/screens/FireRiskAssessmentMatrix/FireRiskAssessmentMatrix";
import SummaryReport from "@src/screens/SummaryReport/SummaryReport";
import FireActionPlan from "@src/screens/FireActionPlan/FireActionPlan";
import ReportSubmitted from "@src/screens/ReportSubmitted/ReportSubmitted";
import ManagementOfFireSafety from "@src/screens/ManagementOfFireSafety/ManagementOfFireSafety";
import PdfViewer from "@src/screens/PdfViewer/PdfViewer";

const { Screen, Navigator } = createNativeStackNavigator<
  QuestionStackParamList
>();

const QuestionStack = () => {
  useHiddenBottomTab(true, true);

  return (
    <Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="SummaryReport"
    >
      <Screen name="GeneralDetails" component={GeneralDetails} />
      <Screen name="FireHazards" component={FireHazards} />
      <Screen
        name="FireProtectionMeasures"
        component={FireProtectionMeasures}
      />
      <Screen
        name="FireRiskAssessmentMatrix"
        component={FireRiskAssessmentMatrix}
      />
      <Screen name="FireActionPlan" component={FireActionPlan} />
      <Screen
        name="ManagementOfFireSafety"
        component={ManagementOfFireSafety}
      />
      <Screen name="SummaryReport" component={SummaryReport} />
      <Screen name="ReportSubmitted" component={ReportSubmitted} />
      <Screen name="PdfViewer" component={PdfViewer} />
    </Navigator>
  );
};
export default QuestionStack;
