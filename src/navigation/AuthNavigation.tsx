import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthStackParamList } from "./AuthNavigation.types";
import LoginScreen from "@src/screens/LoginScreen/LoginScreen";
import SingInScreen from "@src/screens/SingInScreen/SingInScreen";
import SingUpScreen from "@src/screens/SingUpScreen/SingUpScreen";
import BusinessDetails from "@src/screens/BusinessDetails/BusinessDetails";
import CreateAccountAccess from "@src/screens/CreateAccountAccess/CreateAccountAccess";
import { useRoute } from "@react-navigation/native";
import { RootStackAuthProp } from "./RootNavigation.types";
import { useAppSelector } from "@src/store/hooks";
import { selectIsAuthorized, selectUser } from "@src/store/slice/userSlice";
import RecoveryPasswordScreen from "@src/screens/RecoveryPasswordScreen/RecoveryPasswordScreens";
import VerificationCodeScreen from "@src/screens/VerificationCodeScreen/VerificationCodeScreen";
import ResetPasswordScreen from "@src/screens/ResetPasswordScreen/ResetPasswordScreen";
import ResetPasswordSuccess from "@src/screens/ResetPasswordSuccess/ResetPasswordSuccess";
import { TabNavigation } from "./TabNavigatiom";
const { Screen, Navigator } = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigation = () => {
  const routeName = useRoute<RootStackAuthProp["route"]>().params?.routeName;
  const user = useAppSelector(selectUser);
  const isAuthorized = useAppSelector(selectIsAuthorized);
  return !isAuthorized ? (
    <Navigator
      initialRouteName={
        routeName !== undefined
          ? (routeName as keyof AuthStackParamList)
          : user === null || !isAuthorized
          ? "SingInScreen"
          : "LoginScreen"
      }
      screenOptions={{ headerShown: false }}
    >
      <Screen name="SingInScreen" component={SingInScreen} />
      <Screen name="SingUpScreen" component={SingUpScreen} />
      <Screen name="LoginScreen" component={LoginScreen} />
      <Screen name="CreateAccountAccess" component={CreateAccountAccess} />
      <Screen name="BusinessDetails" component={BusinessDetails} />
      <Screen name="RecoveryPassword" component={RecoveryPasswordScreen} />
      <Screen name="VerificationCode" component={VerificationCodeScreen} />
      <Screen name="ResetPasswordScreen" component={ResetPasswordScreen} />
      <Screen name="ResetPasswordSuccess" component={ResetPasswordSuccess} />
    </Navigator>
  ) : (
    <TabNavigation />
  );
};

export default AuthNavigation;
