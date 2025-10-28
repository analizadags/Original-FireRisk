import { Dimensions, StyleSheet, Text, View } from "react-native";
import React, { useContext } from "react";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { ArrowRightIcon } from "@src/assets/icons/ArrowRightIcon";
import * as Progress from "react-native-progress";
import { colors } from "@src/theme/colors/colors";
import {
  DemoContext,
  DemoContextProps,
} from "@src/screens/DemoScreen/DemoScreens";

const DemoFooter = () => {
  const context = useContext(DemoContext) as DemoContextProps;
  const { onSkip, onNext, progress } = context;
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.blockText}>
          <Text style={styles.text}>ASSESSMENT PROGRESS</Text>
          <Text style={styles.text}>{progress * 100}%</Text>
        </View>
        <Progress.Bar
          color={colors.decorative.green}
          progress={progress}
          width={Dimensions.get("window").width - 40}
        />
      </View>
      <View style={styles.buttonGroup}>
        <ButtonDefault
          isGroupButton={true}
          type="outline"
          label="Skip"
          handlePress={onSkip}
        />
        <ButtonDefault
          isGroupButton={true}
          type="primary"
          label="Next"
          icon={<ArrowRightIcon />}
          handlePress={onNext}
        />
      </View>
    </View>
  );
};

export default DemoFooter;

const styles = StyleSheet.create({
  container: {
    rowGap: 20,
    paddingTop: 16,
    paddingBottom: 34,
    alignItems: "center",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    backgroundColor: colors.light.white,
    shadowColor: colors.primary.orange,
    shadowRadius: 12,
    shadowOpacity: 0.9,
    shadowOffset: { width: 0, height: 5 },
  },
  blockText: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    textAlign: "left",
    fontSize: 10,
    paddingBottom: 5,
    color: colors.dark.darkGray,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "space-between",
  },
});
