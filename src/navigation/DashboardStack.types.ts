import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
export type DashboardStackParamList = {
  DashboardScreen: undefined;
  AllPurchasesScreen: undefined;
};
export type DashboardStackProps =
  NativeStackScreenProps<DashboardStackParamList>;
