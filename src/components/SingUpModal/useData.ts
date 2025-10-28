import { yupResolver } from "@hookform/resolvers/yup";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import { IFormFields } from "@src/core/FormCustom/FormCustom";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { numberRegExp, schema, schemaSecure } from "./validation";
import { IRequirements } from "../SecureRequirements/SecureRequirements";
import { colors } from "@src/theme/colors/colors";
import { useAppDispatch } from "@src/store/hooks";
import { setToken, setUser } from "@src/store/slice/userSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useRegisterMutation } from "@src/service/authApi/authApi";
export interface IDefaultSingUpValue {
  firstName: string;
  lastName: string;
  email: string;
}
export interface IDefaultSecureValue {
  password: string;
  confirmPassword: string;
}

export const useData = () => {
  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const dispatch = useAppDispatch();
  const [activeStep, setActiveStep] = useState<number>(0);
  const [visibleModal, setVisibleModal] = useState<boolean>(true);
  const [isCheckedTerms, setIsCheckedTerms] = useState<boolean>(true);
  const [registration, { isLoading, data, error }] = useRegisterMutation();
  console.log(
    "🚀 ~ useData ~  isLoading, data, error :",
    isLoading,
    data,
    error
  );
  const {
    getValues: getUserValues,
    control: controlSignUp,
    formState: { isValid: isValidSignUp },
  } = useForm<IDefaultSingUpValue>({
    mode: "all",
    reValidateMode: "onChange",
    resolver: yupResolver(schema),
  });

  const {
    control: controlSecure,
    getValues: getSecureValue,
    formState: { isValid: isValidSecure, errors: errorsSecure },
  } = useForm<IDefaultSecureValue>({
    mode: "all",
    reValidateMode: "onChange",
    resolver: yupResolver(schemaSecure),
  });

  const onRegister = useCallback(() => {
    registration({
      ...getUserValues(),
      password: getSecureValue("password"),
    })
      .unwrap()
      .then((res) => {
        dispatch(setUser(res.user));
        dispatch(setToken(res.token));
        setVisibleModal(false);
        dispatchNavigation({
          dispatch: navigation.dispatch,
          route: "CreateAccountAccess",
          actionType: "PUSH",
        });
      });
  }, [navigation, getUserValues, registration, setVisibleModal]);

  const onLogin = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "LoginScreen",
      actionType: "PUSH",
    });
  }, [navigation, setVisibleModal]);

  const onNext = useCallback(() => {
    setActiveStep(activeStep + 1);
  }, [activeStep]);

  const onPrev = useCallback(() => {
    setActiveStep(activeStep - 1);
  }, [activeStep]);

  const onClose = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "AuthScreen",
      actionType: "PUSH",
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      setVisibleModal(true);
    }, [navigation])
  );
  const isFocused = useIsFocused();
  13;

  useEffect(() => {
    if (isFocused) {
      setVisibleModal(true);
    }
  }, [isFocused]);
  const formFields: IFormFields[] = [
    {
      name: "firstName",
      label: "First name",
      required: true,
    },
    {
      name: "lastName",
      label: "Last Name",
      required: true,
    },
    {
      name: "email",
      label: "Email address",
      required: true,
    },
  ];

  const formFieldsSecure: IFormFields[] = [
    {
      name: "password",
      label: "Password",
      required: true,
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      required: true,
    },
  ];

  const secureRequirements: IRequirements = {
    min: {
      label: "Minimum 8 characters",
      vaildColor:
        getSecureValue("password")?.length >= 8
          ? colors.decorative.green
          : getSecureValue("password") === ""
          ? colors.dark.gray
          : colors.decorative.red,
    },
    case: {
      label: "Uppercase and lowercase characters",
      vaildColor: numberRegExp.test(getSecureValue("password"))
        ? colors.decorative.green
        : getSecureValue("password") === ""
        ? colors.dark.gray
        : colors.decorative.red,
    },
    number: {
      label: "Minimum 1 number",
      vaildColor: getSecureValue("password")?.match(/\d+/g)
        ? colors.decorative.green
        : getSecureValue("password") === ""
        ? colors.dark.gray
        : colors.decorative.red,
    },
    match: {
      label: "Passwords match",
      vaildColor:
        getSecureValue("password") === getSecureValue("confirmPassword")
          ? colors.decorative.green
          : getSecureValue("password") === "" ||
            getSecureValue("confirmPassword") === ""
          ? colors.dark.gray
          : colors.decorative.red,
    },
  };

  const isFirstStep = Boolean(activeStep === 0);

  return {
    isFirstStep,
    subHeader: isFirstStep ? "Enter personal details" : "Secure your account",
    activeStep,
    formFields: isFirstStep ? formFields : formFieldsSecure,
    control: isFirstStep ? controlSignUp : controlSecure,
    isValid: isFirstStep ? isValidSignUp : isValidSecure,
    errorsSecure,
    secureRequirements,
    visibleModal,
    isCheckedTerms,
    onRegister,
    setIsCheckedTerms,
    onLogin,
    onNext,
    onPrev,
    onClose,
  };
};
