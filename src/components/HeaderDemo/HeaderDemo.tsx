import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import { ArrowDownIcon } from "@src/assets/icons/ArrowDownIcon";
import { SaveIcon } from "@src/assets/icons/SaveIcon";
import { IQuestion } from "@src/consts/types";
interface HeaderDemoProp {
  header?: string;
  handleSaveAndClose: (questionSection: IQuestion["section"]) => void;
}
const HeaderDemo: FC<HeaderDemoProp> = ({
  header = "Fire Hazards",
  handleSaveAndClose,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.text}>THE BLACK DOG - FRA</Text>
        <TouchableOpacity
          style={styles.row}
          onPress={() => {
            handleSaveAndClose("1.1");
          }}
        >
          <SaveIcon />
          <Text style={styles.save}>Save and close</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.textBold}>
        {header} <ArrowDownIcon />
      </Text>
    </View>
  );
};

export default HeaderDemo;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    rowGap: 7.5,
    backgroundColor: "#FFF6E8",
    paddingVertical: 12,
    paddingTop: 55,
    paddingBottom: 62,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  text: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  save: {
    lineHeight: 20,
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  textBold: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.black,
  },
});
