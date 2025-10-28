import { View, Text } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./RootNavigation.types";
import IntroScreen from "@src/screens/IntroScreen/IntroScreen";
import LetsGoScreen from "@src/screens/LetsGoScreen/LetsGoScreen";
import DemoScreens from "@src/screens/DemoScreen/DemoScreens";
import ReportScreen from "@src/screens/ReportScreen/ReportScreen";
import AuthNavigation from "./AuthNavigation";
import { useAppSelector } from "@src/store/hooks";
import { selectUser } from "@src/store/slice/userSlice";
const { Screen, Navigator } = createNativeStackNavigator<RootStackParamList>();

const RootNavigation = () => {
  const user = useAppSelector(selectUser);

  return (
    <Navigator
      initialRouteName={user !== null ? "AuthScreen" : "IntroScreen"}
      screenOptions={{ headerShown: false }}
    >
      <Screen name="IntroScreen" component={IntroScreen} />
      <Screen name="LetsGoScreen" component={LetsGoScreen} />
      <Screen name="DemoScreen" component={DemoScreens} />
      <Screen name="ReportScreen" component={ReportScreen} />
      <Screen name="AuthScreen" component={AuthNavigation} />
    </Navigator>
  );
};

export default RootNavigation;
