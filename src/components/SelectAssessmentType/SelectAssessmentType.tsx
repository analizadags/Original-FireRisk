import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { AssessmentType } from "@src/screens/SelectTypesScreen/useData";
import { RadioButtonIcon } from "@src/assets/icons/RadioButtonIcon";
import { colors } from "@src/theme/colors/colors";
import { CommercialIcon } from "@src/assets/icons/CommercialIcon";
import { ResidentialIcon } from "@src/assets/icons/ResidentialIcon";
interface SelectAssessmentTypeProp {
  type: AssessmentType;
  isSelectedType: boolean;
  onSelect: (type: AssessmentType | string) => void;
}
const SelectAssessmentType: FC<SelectAssessmentTypeProp> = ({
  type,
  isSelectedType,
  onSelect,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onSelect(type);
      }}
      style={[
        styles.container,
        isSelectedType && { borderColor: colors.primary.orange },
      ]}
    >
      <RadioButtonIcon isActive={isSelectedType} />
      {type === "Commercial" ? <CommercialIcon /> : <ResidentialIcon />}
      <Text>{type === "Commercial" ? "Commercial" : "Residential"}</Text>
    </TouchableOpacity>
  );
};

export default SelectAssessmentType;

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "flex-start",
    columnGap: 10,
    paddingVertical: 24,
    paddingHorizontal: 12,
    width: "100%",
    flexDirection: "row",
    maxHeight: 65,
    borderWidth: 1,
    borderColor: colors.light.lightGray,
  },
});
