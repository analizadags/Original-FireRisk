import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DashboardStackParamList } from "./DashboardStack.types";
import DashboardScreen from "../screens/DashboardScreen/DashboardScreen";
import AllPurchasesScreen from "@src/screens/AllPurchasesScreen/AllPurchasesScreen";
import { useHiddenBottomTab } from "@src/hooks/useHiddenBottomTab";

const { Screen, Navigator } = createNativeStackNavigator<
  DashboardStackParamList
>();
export const DashboardStack = () => {
  useHiddenBottomTab(false, true);
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name="DashboardScreen" component={DashboardScreen} />
      <Screen name="AllPurchasesScreen" component={AllPurchasesScreen} />
    </Navigator>
  );
};
