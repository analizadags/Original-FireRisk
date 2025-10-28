import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { schema } from "./validation";
import { IFormFields } from "@src/core/FormCustom/FormCustom";
import { useCallback, useEffect, useState } from "react";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";

export interface IDefaultVerificationCodeValues {
  code: string;
}
export const useData = () => {
  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const [visibleModal, setVisibleModal] = useState<boolean>(true);

  const {
    control,
    setValue,
    getValues,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<IDefaultVerificationCodeValues>({
    mode: "all",
    reValidateMode: "onChange",
    resolver: yupResolver(schema),
  });

  const formFields: IFormFields[] = [
    {
      name: "code",
      label: "",
      required: true,
      type: "code",
    },
  ];

  const onConfirm = handleSubmit(
    useCallback((data) => {
      if (data.code.includes("111111")) {
        setVisibleModal(false);
        dispatchNavigation({
          dispatch: navigation.dispatch,
          route: "ResetPasswordScreen",
          actionType: "PUSH",
        });
      } else setError("code", { message: "Invalid verification code" });
    }, [])
  );

  const handleResendCode = useCallback(() => {
    setValue("code", "");
  }, []);

  const onCancel = useCallback(() => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "",
      actionType: "POP",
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
    visibleModal,
    isValid,
    handleResendCode,
    onConfirm,
    onCancel,
  };
};
