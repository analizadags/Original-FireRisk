import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
interface StepsProp {
  stepsLength: number;
  activeStep: number;
}
const Steps: FC<StepsProp> = ({ stepsLength = 2, activeStep = 0 }) => {
  const steps = [0, 1];
  return (
    <View style={[styles.container]}>
      {steps.map((step, index) => (
        <View
          key={index.toString()}
          style={[styles.step, activeStep === index && styles.activeStep]}
        />
      ))}
    </View>
  );
};

export default Steps;

const styles = StyleSheet.create({
  container: {
    justifyContent: "space-around",
    flexDirection: "row",
    padding: 10,
    width: 80,
  },
  step: {
    borderRadius: 20,
    width: 24,
    padding: 2,
    height: 6,
    backgroundColor: colors.secondary.lightOrange,
  },
  activeStep: { backgroundColor: colors.primary.orange },
});
