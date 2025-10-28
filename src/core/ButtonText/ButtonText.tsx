import { ColorValue, StyleSheet, Text, TextStyle } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
interface ButtonTextProp {
  label: string;
  position: TextStyle["textAlign"];
  handlePress: () => void;
  color?: ColorValue;
  fontSize?: TextStyle["fontSize"];
}
const ButtonText: FC<ButtonTextProp> = ({
  position = "left",
  label,
  handlePress,
  fontSize = 14,
  color = colors.primary.orange,
}) => {
  return (
    <Text
      onPress={handlePress}
      style={[styles.text, { fontSize, color, textAlign: position }]}
    >
      {label}
    </Text>
  );
};

export default ButtonText;

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    paddingHorizontal: 2,
    color: colors.primary.orange,
    fontWeight: "600",
  },
});
