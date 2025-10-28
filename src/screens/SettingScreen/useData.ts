import { useNavigation } from "@react-navigation/native";
import { LogoutIcon } from "@src/assets/icons/LogoutIcon";
import { PrivacyIcon } from "@src/assets/icons/PrvacyIcon";
import { SupportIcon } from "@src/assets/icons/SupportIcon";
import { TermsIcon } from "@src/assets/icons/TermsIcon";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { SettingStackProp } from "@src/navigation/SettingStack.type";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  logout,
  selectBuissines,
  selectUser,
} from "@src/store/slice/userSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useCallback, useState } from "react";
import { Consumer } from "react-native-paper/lib/typescript/core/settings";
interface ISystemNavigation {
  label: string;
  icon: () => JSX.Element;
  onNavigation: () => void;
}
export const useData = () => {
  const navigation =
    useNavigation<(SettingStackProp & AuthStackProp)["navigation"]>();
  const user = useAppSelector(selectUser);
  const business = useAppSelector(selectBuissines);

  const dispatch = useAppDispatch();
  const [visibleLogoutModal, setVisibleLogoutModal] = useState<boolean>(false);

  const systemNavigation: ISystemNavigation[] = [
    {
      label: "Contact support",
      icon: SupportIcon,
      onNavigation: () => {
        navigation.push("SupportScreen");
      },
    },
    {
      label: "Terms of use",
      icon: TermsIcon,
      onNavigation: () => {
        navigation.push("TermsScreen");
      },
    },
    {
      label: "Privacy Policy",
      icon: PrivacyIcon,
      onNavigation: () => {
        navigation.push("PrivacyScreen");
      },
    },
    {
      label: "Log out",
      icon: LogoutIcon,
      onNavigation: () => {
        setVisibleLogoutModal(true);
      },
    },
  ];

  const onNoLogout = useCallback(() => {
    setVisibleLogoutModal(false);
  }, []);

  const onLogout = useCallback(() => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "LoginScreen",
      actionType: "REPLACE",
    });
    dispatch(logout());
  }, []);

  const onGoToAccount = useCallback(() => {
    navigation.push("AccountScreen");
  }, []);

  return {
    user,
    logo: business?.logo,
    visibleLogoutModal,
    systemNavigation,
    onGoToAccount,
    onNoLogout,
    onLogout,
  };
};
