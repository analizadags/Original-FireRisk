import { useCallback, useEffect, useState } from "react";
import { selectUser, setIsAuthorized } from "@src/store/slice/userSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useForm } from "react-hook-form";
import { IDefaultSecureValue } from "@src/components/SingUpModal/useData";
import { IFormFields } from "@src/core/FormCustom/FormCustom";
import { LockIcon } from "@src/assets/icons/LockIcon";
import TouchID from "react-native-touch-id";
import { Alert } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useLoginMutation } from "@src/service/authApi/authApi";
type IDefaultLoginValue = Omit<IDefaultSecureValue, "confirmPassword">;
const optionalConfigObject = {
  title: "Authentication Required", // Android
  imageColor: "#e00606", // Android
  imageErrorColor: "#ff0000", // Android
  sensorDescription: "Touch sensor", // Android
  sensorErrorDescription: "Failed", // Android
  cancelText: "Cancel", // Android
  fallbackLabel: "Show Passcode", // iOS (if empty, then label is hidden)
  unifiedErrors: false, // use unified error messages (default false)
  passcodeFallback: false, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
};
export const useData = () => {
  const [biometryType, setBiometryType] = useState<string>("FaceID");
  const [visibleModal, setVisibleModal] = useState<boolean>(true);
  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const [login, { isLoading, data, error }] = useLoginMutation();

  const {
    control,
    getValues,
    setError,
    formState: { isDirty, errors },
  } = useForm<IDefaultLoginValue>({
    mode: "all",
    reValidateMode: "onSubmit",
  });

  const formFields: IFormFields[] = [
    {
      label: "Password",
      name: "password",
      required: true,
      icon: LockIcon,
    },
  ];

  const onLogin = useCallback(() => {
    if (getValues("password"))
      login({
        email: user?.email?.toString() as string,
        password: getValues("password"),
      })
        .then((res) => {
          dispatch(setIsAuthorized());
          console.log("IS_AUTHORIZED");
        })
        .catch((err) => {
          setError("password", { message: "Incorrect password" });
        });
  }, []);

  const onForgotPassword = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "RecoveryPassword",
      actionType: "PUSH",
    });
  }, []);

  const onClose = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "",
      actionType: "POP_TO_TOP",
    });
  }, []);

  const onTouchId = useCallback(() => {
    console.log("faceid");

    TouchID.authenticate("FaceId", optionalConfigObject)
      .then((success: any) => {
        dispatch(setIsAuthorized());

        console.log(success);
      })
      .catch((error: any) => {
        Alert.alert("Authentication Failed", error.message);
      });
  }, []);
  useFocusEffect(
    useCallback(() => {
      setVisibleModal(true);
    }, [])
  );
  return {
    user,
    control,
    formFields,
    visibleModal,
    onLogin,
    onForgotPassword,
    onClose,
    onTouchId,
  };
};
