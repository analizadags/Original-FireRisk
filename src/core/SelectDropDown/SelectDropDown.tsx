import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useState } from "react";
import { DropDownIcon } from "@src/assets/icons/DropDownIcon";
import { Dropdown } from "react-native-element-dropdown";

import { colors } from "@src/theme/colors/colors";
export interface IItemData {
  value: string;
  label?: string;
}
interface SelectDropDownProps {
  label?: string;
  placeholder?: string;
  selected?: string;
  data: IItemData[];
  onSelect: (value: string) => void;
}
const SelectDropDown: FC<SelectDropDownProps> = ({
  label,
  data,
  selected,
  placeholder,
  onSelect,
}) => {
  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const renderLabel = () => {
    if (value || isFocus) {
      return (
        <Text style={[styles.label, isFocus && { color: "blue" }]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };
  return (
    <View style={styles.container}>
      {label && <Text>{label}</Text>}
      <Dropdown
        style={[
          styles.selectField,
          isFocus && { borderColor: colors.primary.orange },
        ]}
        search
        searchPlaceholder="Search"
        dropdownPosition="auto"
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        data={data || []}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        value={selected}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          onSelect(item?.value);
          setValue(item.value);
          setIsFocus(false);
        }}
      />
    </View>
  );
};

export default SelectDropDown;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light.white,
    width: "100%",
    paddingVertical: 12,
    rowGap: 8,
  },

  selectField: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    borderColor: colors.light.lightGray,
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdown: {
    height: 40,
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    fontSize: 12,
    fontWeight: "400",
    paddingBottom: 8,
    color: colors.dark.darkGrayOpacity,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});
