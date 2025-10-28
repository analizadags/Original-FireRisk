import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, PropsWithChildren } from "react";
import { RadioButtonIcon } from "@src/assets/icons/RadioButtonIcon";
import { colors } from "@src/theme/colors/colors";
interface SelectWrapperProp {
  isSelected: boolean;
  value: unknown;
  activeBg?: boolean;
  onSelect: (value: any) => void;
}
const SelectWrapper: FC<PropsWithChildren<SelectWrapperProp>> = ({
  isSelected,
  children,
  onSelect,
  activeBg,
  value,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onSelect(value);
      }}
      style={[
        styles.container,
        isSelected && { borderColor: colors.primary.orange },
        isSelected &&
          activeBg && {
            backgroundColor: colors.secondary.lightOrange,
            borderWidth: 0,
          },
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          columnGap: 16,
        }}
      >
        <RadioButtonIcon isActive={isSelected} />
        {children}
      </View>
    </TouchableOpacity>
  );
};

export default SelectWrapper;

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    borderColor: colors.light.lightGray,
    paddingHorizontal: 16,
    borderWidth: 1,
    paddingVertical: 14,
    marginVertical: 4,
  },
});
