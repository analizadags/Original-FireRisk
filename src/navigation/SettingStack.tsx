import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SettingStackParamList } from "./SettingStack.type";
import AccountScreen from "@src/screens/AccountScreen/AccountScreen";
import SettingScreen from "@src/screens/SettingScreen/SettingScreen";
import SupportScreen from "@src/screens/SupportScreen/SupportScreen";
import TermsScreen from "@src/screens/TermsScreen/TermsScreen";
import PrivacyScreen from "@src/screens/PrivacyScreen/PrivacyScreen";
import AccountEdit from "@src/screens/AccountEdit/AccountEdit";
const { Screen, Navigator } = createNativeStackNavigator<
  SettingStackParamList
>();
export const SettingStack = () => {
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name="SettingScreen" component={SettingScreen} />
      <Screen name="AccountScreen" component={AccountScreen} />
      <Screen name="AccountEditScreen" component={AccountEdit} />
      <Screen name="SupportScreen" component={SupportScreen} />
      <Screen name="TermsScreen" component={TermsScreen} />
      <Screen name="PrivacyScreen" component={PrivacyScreen} />
    </Navigator>
  );
};
