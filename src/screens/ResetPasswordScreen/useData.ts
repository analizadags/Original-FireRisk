import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import {
  numberRegExp,
  schemaSecure,
} from "@src/components/SingUpModal/validation";
import { useCallback, useEffect, useState } from "react";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import type { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import type { IDefaultSecureValue } from "./../../components/SingUpModal/useData";
import type { IFormFields } from "@src/core/FormCustom/FormCustom";
import type { IRequirements } from "@src/components/SecureRequirements/SecureRequirements";
import { colors } from "@src/theme/colors/colors";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";

export const useData = () => {
  const {
    control,
    getValues,
    formState: { isValid, errors },
  } = useForm<IDefaultSecureValue>({
    mode: "all",
    reValidateMode: "onChange",
    resolver: yupResolver(schemaSecure),
  });
  const navigation = useNavigation<AuthStackProp["navigation"]>();

  const [visibleModal, setVisibleModal] = useState<boolean>(true);
  const formFields: IFormFields[] = [
    {
      name: "password",
      label: "Enter new password",
      required: true,
    },
    {
      name: "confirmPassword",
      label: "Confirm new password",
      required: true,
    },
  ];
  const secureRequirements: IRequirements = {
    min: {
      label: "Minimum 8 characters",
      vaildColor:
        getValues("password")?.length >= 8
          ? colors.decorative.green
          : getValues("password") === ""
          ? colors.dark.gray
          : colors.decorative.red,
    },
    case: {
      label: "Uppercase and lowercase characters",
      vaildColor: numberRegExp.test(getValues("password"))
        ? colors.decorative.green
        : getValues("password") === ""
        ? colors.dark.gray
        : colors.decorative.red,
    },
    number: {
      label: "Minimum 1 number",
      vaildColor: getValues("password")?.match(/\d+/g)
        ? colors.decorative.green
        : getValues("password") === ""
        ? colors.dark.gray
        : colors.decorative.red,
    },
    match: {
      label: "Passwords match",
      vaildColor:
        getValues("password") === getValues("confirmPassword")
          ? colors.decorative.green
          : getValues("password") === "" || getValues("confirmPassword") === ""
          ? colors.dark.gray
          : colors.decorative.red,
    },
  };
  const onCancel = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "",
      actionType: "POP",
    });
  }, []);
  const onConfirm = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "ResetPasswordSuccess",
      actionType: "PUSH",
    });
  }, []);
  useFocusEffect(
    useCallback(() => {
      setVisibleModal(true);
    }, [navigation])
  );
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      setVisibleModal(true);
    }
  }, [isFocused]);
  return {
    formFields,
    control,
    secureRequirements,
    visibleModal,
    isValid,
    onConfirm,
    onCancel,
  };
};
