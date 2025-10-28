import { Alert, StyleSheet, Text, View } from "react-native";
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from "react-native-popup-menu";
import React, { FC, PropsWithChildren } from "react";
import { DeleteIcon } from "@src/assets/icons/DeleteIcon";
import { ContinueEditIcon } from "@src/assets/icons/ContinueEditIcon";
import { colors } from "@src/theme/colors/colors";
export interface IOptionsMenu {
  label: string;
  icon?: () => JSX.Element;
  onSelect: () => void;
}
interface MenuWrapperProp {
  options: IOptionsMenu[];
}

const MenuWrapper: FC<PropsWithChildren<MenuWrapperProp>> = ({
  children,
  options,
}) => {
  return (
    <View>
      <Menu>
        <MenuTrigger>{children}</MenuTrigger>

        <MenuOptions optionsContainerStyle={styles.menuOptions}>
          {options.map((option) => (
            <MenuOption
              key={option.label}
              onSelect={() => {
                option.onSelect();
              }}
              style={styles.option}
            >
              {option.icon && option.icon()}
              <Text style={styles.optionText}>{option.label}</Text>
            </MenuOption>
          ))}
        </MenuOptions>
      </Menu>
    </View>
  );
};

export default MenuWrapper;

const styles = StyleSheet.create({
  menuOptions: {
    borderRadius: 12,
    width: "40%",
    padding: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // Prefer "gap" for RN 0.71+ instead of "columnGap"
    justifyContent: "flex-start",
  },
  optionText: {
    color: colors.dark.black,
    fontSize: 12,
    fontWeight: "bold",
  },
});
