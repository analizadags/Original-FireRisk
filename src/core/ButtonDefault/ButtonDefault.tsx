import {
  ColorValue,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
type ButtonType = "primary" | "outline" | "white";
interface ButtonDefaultProps {
  handlePress: () => void;
  icon?: JSX.Element;
  leftIcon?: JSX.Element;
  label: string;
  isGroupButton?: boolean;
  lineColor?: ColorValue;
  type: ButtonType;
  disabled?: boolean;
}
const ButtonDefault: FC<ButtonDefaultProps> = ({
  handlePress,
  icon,
  leftIcon,
  label,
  isGroupButton,
  lineColor = colors.primary.orange,
  disabled,
  type = "primary",
}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={handlePress}
      style={[
        styles.button,
        type === "primary" && styles.primaryButton,
        type == "white" && {
          backgroundColor: colors.light.white,
          borderColor: colors.light.white,
          shadowOpacity: 0,
        },
        type === "outline" && { shadowOpacity: 0, borderColor: lineColor },
        disabled && { opacity: 0.4 },
        isGroupButton && { width: "45%" },
      ]}
    >
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          alignSelf: "center",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {leftIcon && leftIcon}
        <Text
          style={[
            styles.label,
            lineColor && { color: lineColor },
            type === "primary" && styles.primaryLabel,
            type === "white" && { color: colors.primary.orange },
          ]}
        >
          {""}
          {label}
        </Text>
        {icon && icon}
      </View>
    </TouchableOpacity>
  );
};

export default ButtonDefault;

const styles = StyleSheet.create({
  button: {
    shadowColor: colors.dark.black,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    shadowOpacity: 0.3,
    elevation: 4,
    paddingVertical: 12,
    width: "90%",
    alignSelf: "center",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderColor: colors.primary.orange,
    borderWidth: 1.5,
  },
  primaryButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.orange,
  },
  label: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary.orange,
  },
  primaryLabel: { color: colors.light.white },
});
