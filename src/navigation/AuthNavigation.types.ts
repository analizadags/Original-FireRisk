import type {NativeStackScreenProps} from '@react-navigation/native-stack';
export type AuthStackParamList = {
  SingInScreen: undefined;
  SingUpScreen: undefined;
  LoginScreen: undefined;
  CreateAccountAccess: undefined;
  BusinessDetails: undefined;
  RecoveryPassword: undefined;
  VerificationCode: undefined;
  ResetPasswordScreen: undefined;
  ResetPasswordSuccess: undefined;
};
export type AuthStackProp = NativeStackScreenProps<AuthStackParamList>;
