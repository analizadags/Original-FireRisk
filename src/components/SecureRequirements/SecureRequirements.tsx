import { ColorValue, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { ValidCircleIcon } from "@src/assets/icons/ValidCircleIcon";
import { colors } from "@src/theme/colors/colors";
export type IRequirementsKey = "min" | "case" | "number" | "match";
export type IRequirements = Record<
  IRequirementsKey,
  { label: string; vaildColor: ColorValue }
>;
interface SecureRequirementsProps {
  requirements: IRequirements;
}
const SecureRequirements: FC<SecureRequirementsProps> = ({ requirements }) => {
  return (
    <View style={{ paddingVertical: 32 }}>
      {Object.values(requirements).map((requirement) => (
        <View key={requirement.label} style={{ flexDirection: "row" }}>
          <ValidCircleIcon fill={requirement.vaildColor} />
          <Text>{requirement.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default SecureRequirements;

const styles = StyleSheet.create({});
