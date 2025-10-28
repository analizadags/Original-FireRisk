import { View, Text, TouchableOpacity } from "react-native";
import React, { FC } from "react";
interface ButtonIconProps {
  handlePress: () => void;
  icon: JSX.Element;
}
const ButtonIcon: FC<ButtonIconProps> = ({ handlePress, icon }) => {
  return (
    <TouchableOpacity style={{ paddingTop: 6 }} onPress={handlePress}>
      {icon}
    </TouchableOpacity>
  );
};

export default ButtonIcon;
