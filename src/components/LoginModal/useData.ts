import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MailIcon } from "@src/assets/icons/MailIcon";
import { LockIcon } from "@src/assets/icons/LockIcon";
import { yupResolver } from "@hookform/resolvers/yup";
import { shcema } from "./validation";
import type { IFormFields } from "@src/core/FormCustom/FormCustom";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from "@react-navigation/native";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  selectUser,
  setIsAuthorized,
  setToken,
  setUser,
} from "@src/store/slice/userSlice";
import { useLoginMutation } from "@src/service/authApi/authApi";
export interface IDefaultLoginValue {
  email: string;
  password: string;
}
export const useData = () => {
  const [login, { isLoading, data, error }] = useLoginMutation();
  console.log("🚀 ~ useData ~ error:", error, data, isLoading);
  const [visibleModal, setVisibleModal] = useState<boolean>(true);
  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const {
    control,
    getValues,
    formState: { isValid },
    watch,
    handleSubmit,
  } = useForm<IDefaultLoginValue>({
    mode: "all",
    reValidateMode: "onChange",
    resolver: yupResolver(shcema),
  });

  const formFields: IFormFields[] = [
    {
      label: "Email address",
      name: "email",
      required: true,
      icon: MailIcon,
    },
    {
      label: "Password",
      name: "password",
      required: true,
      icon: LockIcon,
    },
  ];
  const onForgotPassord = useCallback(() => {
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
      route: "AuthScreen",
      actionType: "PUSH",
    });
  }, []);
  const onLogin = handleSubmit(
    useCallback(() => {
      dispatch(setIsAuthorized());
    }, [])
  );
  const onSinUp = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "SingUpScreen",
      actionType: "PUSH",
    });
  }, []);

  const onSubmit = useCallback(() => {
    login({ email: getValues("email"), password: getValues("password") })
      .unwrap()
      .then((res) => {
        console.log("LOGIN", res);

        dispatch(setUser(res.user));
        dispatch(setToken(res.token));
        dispatch(setIsAuthorized());
      })
      .catch((err) => console.log(err));
  }, [user, login, dispatch]);
  useEffect(() => {
    const subscription = watch((value, { name, type }) =>
      console.log(value, name, type)
    );
    return () => subscription.unsubscribe();
  }, [watch]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      setVisibleModal(true);
    }
  }, [isFocused]);
  useFocusEffect(
    useCallback(() => {
      setVisibleModal(true);
    }, [navigation])
  );
  return {
    control,
    visibleModal,
    formFields,
    isDisableBtn: !isValid,
    onForgotPassord,
    onSubmit,
    onClose,
    onSinUp,
  };
};
