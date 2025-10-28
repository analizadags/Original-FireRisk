import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import DashboardScreen from "@src/screens/DashboardScreen/DashboardScreen";
export type TabNavigationParamList = {
  DashboardStack: undefined;
  PurchaseStack: undefined;
  AddAssessmentStack: undefined;
  AssessmentsStack: undefined;
  SettingStack: undefined;
};

export type TabNavigationProp = BottomTabScreenProps<TabNavigationParamList>;
