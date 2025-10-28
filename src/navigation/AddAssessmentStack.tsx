import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AddAssessmentStackParamList } from "./AddAssessmentStack.types";
import SelectTypesScreen from "@src/screens/SelectTypesScreen/SelectTypesScreen";
import SelectCountry from "@src/screens/SelectCountry/SelectCountry";
import BasicDetailsAssessment from "@src/screens/BasicDetailsAssessment/BasicDetailsAssessment";
import PurchaseOptions from "@src/screens/PurchaseOptions/PurchaseOptions";
import LandingPage from "@src/screens/LandingPage/LandingPage";
import QuestionStack from "./QuestionStack";

const { Screen, Navigator } = createNativeStackNavigator<
  AddAssessmentStackParamList
>();
import { LogBox } from "react-native";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
]);
export const AddAssessmentStack = () => {
  return (
    <Navigator screenOptions={{ freezeOnBlur: true, headerShown: false }}>
      <Screen name="SelectTypesScreen" component={SelectTypesScreen} />
      <Screen name="SelectCountry" component={SelectCountry} />
      <Screen
        name="BasicDetailsAssessment"
        component={BasicDetailsAssessment}
      />
      <Screen name="PurchaseOptions" component={PurchaseOptions} />
      <Screen name="LandingPage" component={LandingPage} />
      <Screen
        name="QuestionStack"
        component={QuestionStack}
        // listeners={("focus", () => {})}
      />
    </Navigator>
  );
};
