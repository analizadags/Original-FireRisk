import { MailIcon } from "@src/assets/icons/MailIcon";
import { IDefaultLoginValue } from "@src/components/LoginModal/useData";
import { IFormFields } from "@src/core/FormCustom/FormCustom";
import { useForm } from "react-hook-form";
import { useCallback, useState } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./validation";
import { dispatchNavigation } from "../../utils/dispatchNavigation";
const listEmail = ["test@test.com", "test1@test.com"];
export const useData = () => {
  const {
    handleSubmit,
    control,
    getValues,
    setError,
    formState: { isValid, errors },
  } = useForm<Omit<IDefaultLoginValue, "password">>({
    mode: "all",
    reValidateMode: "onChange",
    resolver: yupResolver(schema),
  });
  const [isEmailFound, setIsEmailFound] = useState<boolean>(false);
  const [visibleModal, setVisibleModal] = useState<boolean>(true);

  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const formFields: IFormFields[] = [
    { name: "email", label: "", required: true, icon: MailIcon },
  ];
  const onReset = handleSubmit(
    useCallback((data) => {
      if (listEmail.some((email) => email.lastIndexOf(data.email))) {
        setVisibleModal(false);
        setIsEmailFound(true);
      } else setError("email", { message: `Email doesn't exist` });
    }, [])
  );
  const onContinue = useCallback(() => {
    setVisibleModal(false);
    setIsEmailFound(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "VerificationCode",
      actionType: "PUSH",
    });
  }, []);

  const onCancel = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "LoginScreen",
      actionType: "PUSH",
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      setVisibleModal(true);
    }, [navigation])
  );
  return {
    email: getValues("email"),
    formFields,
    isValid,
    control,
    visibleModal,
    isEmailFound,
    onContinue,
    onReset,
    onCancel,
  };
};
