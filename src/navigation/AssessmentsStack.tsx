import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AssessmentsStackParamList } from "./Assessments.Stack.types";
import AssessmentsScreen from "../screens/AssessmentsScreen/AssessmentsScreen";
const { Screen, Navigator } = createNativeStackNavigator<
  AssessmentsStackParamList
>();
const AssessmentsStack = () => {
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name="AssessmentsScreen" component={AssessmentsScreen} />
    </Navigator>
  );
};
export default AssessmentsStack;
