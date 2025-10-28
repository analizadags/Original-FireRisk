import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TabNavigationParamList } from "./TabNavigation.types";
import { DashboardStack } from "./DashboardStack";
import { TabsUi } from "@src/core/TabUi/TabUi";
import { AddAssessmentStack } from "./AddAssessmentStack";
import AssessmentsStack from "./AssessmentsStack";
import { SettingStack } from "./SettingStack";
import PurchaseOptions from "@src/screens/PurchaseOptions/PurchaseOptions";
import { selectHiddenBottomTab } from "../store/slice/appSlice";
import { useAppSelector } from "@src/store/hooks";
const { Screen, Navigator } = createBottomTabNavigator<
  TabNavigationParamList
>();
const tabs = [
  { name: "DashboardStack" },
  { name: "PurchaseStack" },
  { name: "AddAssessmentStack" },
  { name: "AssessmentsStack" },
  { name: "SettingStack" },
];
export const TabNavigation = () => {
  const hiddenBottomTab = useAppSelector(selectHiddenBottomTab);
  return (
    <Navigator
      backBehavior="firstRoute"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: 0,
          borderTopColor: "#fff",
        },
      }}
      tabBar={(props) => !hiddenBottomTab && <TabsUi {...{ tabs, ...props }} />}
    >
      <Screen name="DashboardStack" component={DashboardStack} />
      <Screen name="PurchaseStack" component={PurchaseOptions} />
      <Screen name="AddAssessmentStack" component={AddAssessmentStack} />
      <Screen name="AssessmentsStack" component={AssessmentsStack} />
      <Screen name="SettingStack" component={SettingStack} />
    </Navigator>
  );
};
