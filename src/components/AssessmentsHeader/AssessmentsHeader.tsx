import {
  ColorValue,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import { FilterIcon } from "@src/assets/icons/FilterIcon";
interface AssessmentsHeaderProp {
  BG: ColorValue;
  onToggleFilter: () => void;
}
const AssessmentsHeader: FC<AssessmentsHeaderProp> = ({
  BG,
  onToggleFilter,
}) => {
  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: BG,
        },
      ]}
    >
      <Text style={styles.text}>My Fire Risk Assessments</Text>
      <TouchableOpacity onPress={onToggleFilter} style={styles.btn}>
        <FilterIcon />
      </TouchableOpacity>
    </View>
  );
};

export default AssessmentsHeader;

const styles = StyleSheet.create({
  text: { fontSize: 19, color: colors.dark.black, fontWeight: "bold" },
  btn: {
    backgroundColor: colors.light.white,
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "absolute",
    width: "100%",
    flex: 1,
    zIndex: 3333,
    paddingHorizontal: 20,
    paddingVertical: 70,
  },
});
