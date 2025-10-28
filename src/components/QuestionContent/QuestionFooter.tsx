import { Dimensions, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { ArrowRightIcon } from "@src/assets/icons/ArrowRightIcon";
import * as Progress from "react-native-progress";
import { BackArrowIcon } from "@src/assets/icons/BackArrowIcon";
interface QuestionFooterProp {
  onNext: () => void;
  onPrev: () => void;
  visiblePrevBtn?: boolean;
  disabledNextBtn?: boolean;
  nextBtnLabel?: string;
  progress: number | null | undefined;
}
const QuestionFooter: FC<QuestionFooterProp> = ({
  onNext,
  onPrev,
  nextBtnLabel = "Next",
  visiblePrevBtn,
  disabledNextBtn,
  progress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.blockText}>
        <Text style={styles.text}>ASSESSMENT PROGRESS</Text>
        <Text style={styles.text}>{Number(progress) * 100}%</Text>
      </View>
      <Progress.Bar
        color={colors.decorative.green}
        progress={Number(progress || 0.2)}
        width={Dimensions.get("window").width - 40}
      />
      <View style={styles.buttonGroup}>
        {visiblePrevBtn && (
          <ButtonDefault
            isGroupButton={true}
            type="outline"
            label="Prev"
            leftIcon={<BackArrowIcon color={colors.decorative.red} />}
            handlePress={onPrev}
          />
        )}
        <ButtonDefault
          disabled={disabledNextBtn}
          isGroupButton={visiblePrevBtn}
          type="primary"
          label={nextBtnLabel}
          icon={<ArrowRightIcon />}
          handlePress={onNext}
        />
      </View>
    </View>
  );
};

export default QuestionFooter;

const styles = StyleSheet.create({
  container: {
    rowGap: 20,
    width: "100%",
    alignItems: "center",
    paddingBottom: 0,
    paddingVertical: 20,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    backgroundColor: colors.light.white,
    shadowColor: colors.primary.orange,
    shadowRadius: 12,
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 5 },
  },
  blockText: {
    width: "100%",
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  text: {
    textAlign: "left",
    fontSize: 10,
    color: colors.dark.darkGray,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "space-between",
  },
});
