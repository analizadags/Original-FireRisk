import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
export type RootStackParamList = {
  IntroScreen: undefined;
  LetsGoScreen: undefined;
  DemoScreen: undefined;
  ReportScreen: undefined;
  AuthScreen: {routeName: string} | undefined;
  CreateAccountScreen: undefined;
};
export type RootStackProp = NativeStackScreenProps<RootStackParamList>;
export type RootStackAuthProp = NativeStackScreenProps<
  RootStackParamList,
  'AuthScreen'
>;
