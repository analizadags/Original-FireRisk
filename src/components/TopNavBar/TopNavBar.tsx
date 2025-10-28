import { StyleSheet, Text, View, ViewStyle } from "react-native";
import React, { FC, useCallback } from "react";
import { colors } from "@src/theme/colors/colors";
import ButtonIcon from "@src/core/ButtonIcon/ButtonIcon";
import { BackArrowIcon } from "@src/assets/icons/BackArrowIcon";
import { useNavigation } from "@react-navigation/native";
import { RootStackProp } from "@src/navigation/RootNavigation.types";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { DashboardStackProps } from "@src/navigation/DashboardStack.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
interface TopNavBarProp {
  textBold: string;
  text: string;
  backgroundColor?: ViewStyle["backgroundColor"];
  visibleBackBtn?: boolean;
  hiddenBottomBorder?: boolean;
  backIcon?: JSX.Element;
  onClose?: () => void;
}
const TopNavBar: FC<TopNavBarProp> = ({
  text,
  textBold,
  hiddenBottomBorder,
  backgroundColor,
  backIcon,
  onClose,
  visibleBackBtn,
}) => {
  const navigation = useNavigation<
    RootStackProp["navigation"] &
      AuthStackProp["navigation"] &
      DashboardStackProps["navigation"]
  >();
  const onGoBack = useCallback(() => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      actionType: "POP",
      route: "",
    });
  }, []);

  return (
    <View
      style={[
        styles.container,
        backgroundColor
          ? { backgroundColor: backgroundColor }
          : { backgroundColor: colors.secondary.lightOrange },
        hiddenBottomBorder && { borderBottomWidth: 0 },
      ]}
    >
      {visibleBackBtn && (
        <ButtonIcon
          icon={backIcon || <BackArrowIcon />}
          handlePress={onClose || onGoBack}
        />
      )}
      <View>
        <Text>{text}</Text>
        <Text
          style={{
            fontSize: 23,
            paddingBottom: 16,
            fontWeight: "bold",
            color: colors.dark.black,
          }}
        >
          {textBold}
        </Text>
      </View>
    </View>
  );
};

export default TopNavBar;
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    rowGap: 7.5,
    borderBottomWidth: 1,
    justifyContent: "flex-end",
    borderBlockColor: colors.light.lightGray,
    backgroundColor: colors.secondary.lightOrange,
    paddingVertical: 12,
    paddingTop: 12,
  },
  text: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  textBold: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.black,
  },
});
