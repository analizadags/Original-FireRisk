import { useNavigation } from "@react-navigation/native";
import { TabNavigationProp } from "@src/navigation/TabNavigation.types";
import { useAppDispatch } from "@src/store/hooks";
import { toggleBottomTab } from "@src/store/slice/appSlice";
import { useEffect } from "react";

export const useHiddenBottomTab = (
  hidden: boolean,
  visibleBeforeRemove: boolean
) => {
  const navigation = useNavigation<TabNavigationProp["navigation"]>();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const subscription = navigation.addListener("focus", () => {
      dispatch(toggleBottomTab(hidden));
    });
    const blurSubscription = navigation.addListener("beforeRemove", () => {
      !visibleBeforeRemove && dispatch(toggleBottomTab(false));
    });
    return () => {
      subscription();
      blurSubscription();
    };
  }, [hidden, navigation]);
};
