import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useCallback } from "react";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import StepIndicator from "react-native-step-indicator";
import { GradientArrowRightIcon } from "@src/assets/icons/GradientArrowIcon";
import { StepIndicatorStyles } from "react-native-step-indicator/lib/typescript/src/types";
import { QuestionStackParamList } from "@src/navigation/QuestionStack.type";
import { useNavigation } from "@react-navigation/native";
import { AddAssessmentProp } from "@src/navigation/AddAssessmentStack.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { selectCompletedQuestionStep } from "@src/store/slice/questionSlice";
import { useAppSelector } from "@src/store/hooks";
import { colors } from "@src/theme/colors/colors";
import {
  selectCurrentAssessment,
} from "@src/store/slice/assessmentSlice";
import { numberRegExp } from "../SingUpModal/validation";
import { selectAssessment_1, selectCompletedAnswerTheQuestionStep } from "@src/store/slice/assessment_1";
interface IStep {
  label: string;
  route: keyof QuestionStackParamList;
  value: string;
}
export const steppers: IStep[] = [
  {
    label: "General details",
    route: "GeneralDetails",
    value: "GENERAL INFORMATION",
  },
  {
    label: "Fire Hazards",
    route: "FireHazards",
    value: "FIRE HAZARDS AND THEIR ELIMINATION OR CONTROL",
  },
  {
    label: "Fire Protection Measures",
    route: "FireProtectionMeasures",
    value: "FIRE PROTECTION MEASURES",
  },
  {
    label: "Management of Fire Safety",
    route: "ManagementOfFireSafety",
    value: "MANAGEMENT OF FIRE SAFETY",
  },
  {
    label: "FRA Matrix/Action Plan",
    route: "FireRiskAssessmentMatrix",
    value: "FIRE RISK ASSESSMENT MATRIX",
  },
];
const stepIndicatorStyles: StepIndicatorStyles = {
  stepIndicatorSize: 30,
  currentStepIndicatorSize: 30,
  separatorStrokeWidth: 3,
  stepStrokeWidth: 1,
  currentStepStrokeWidth: 1,
  labelAlign: "flex-start",
  stepStrokeUnFinishedColor: colors.light.lightGray,
  stepStrokeCurrentColor: colors.decorative.green,
  separatorFinishedColor: colors.decorative.green,
  separatorUnFinishedColor: colors.light.lightGray,
  stepIndicatorFinishedColor: colors.decorative.green,
  stepIndicatorUnFinishedColor: colors.light.white,
  stepIndicatorCurrentColor: "#EFFCED",
  stepIndicatorLabelFontSize: 15,

  currentStepIndicatorLabelFontSize: 15,
  stepIndicatorLabelCurrentColor: colors.decorative.green,
  stepIndicatorLabelFinishedColor: "#ffffff",
  stepIndicatorLabelUnFinishedColor: colors.light.lightGray,
  labelColor: "#666666",
  labelSize: 15,
  currentStepLabelColor: "#fe7013",
};

const StepProgress = () => {
  const [currentPage, setCurrentPage] = React.useState<number>(0);
  const completedQuestionStep = useAppSelector(
    selectCompletedAnswerTheQuestionStep
  );
  const assessment = useAppSelector(selectAssessment_1);

  const visibilityConfig = React.useRef({ itemVisiblePercentThreshold: 12 })
    .current;
  const navigation = useNavigation<AddAssessmentProp["navigation"]>();
  const onNavigate = useCallback((route: keyof QuestionStackParamList) => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "QuestionStack",
      params: {
        screen: route,
      },
      actionType: "PUSH",
    });
  }, []);

  const renderPage = (rowData: IStep) => {
    return (
      <TouchableOpacity
        onPress={() => {
          onNavigate(rowData.route);
        }}
        style={styles.rowItem}
      >
        <Text style={styles.title}>{rowData.label}</Text>
        <GradientArrowRightIcon />
      </TouchableOpacity>
    );
  };

  const onViewableItemsChanged = React.useCallback(
    ({ viewableItems }: { viewableItems: any }) => {
      const visibleItemsCount = viewableItems.length;
      if (visibleItemsCount !== 0) {
        setCurrentPage(viewableItems[visibleItemsCount - 1].index);
      }
    },
    []
  );

  return (
    <View style={styles.container}>
      <View
        style={{ alignItems: "flex-start", paddingTop: 20, marginBottom: 10 }}
      >
        <AnimatedCircularProgress
          size={66}
          width={4}
          backgroundWidth={3}
          fill={
           
           22
          }
          tintColor='#05BD02'
          dashedBackground={{width: 4, gap: 0,  }}
          tintTransparency={false}
          rotation={360}
          arcSweepAngle={360}
          backgroundColor={colors.light.lightGray}
        >
          {() => (
            <Text>
              {isNaN(completedQuestionStep)
                ? 0
                : completedQuestionStep + 18 > 100
                ? 100
                : completedQuestionStep * 18}
              %
            </Text>
          )}
        </AnimatedCircularProgress>
        <View
          style={[
            styles.verticalLine,
            {
              borderRightColor:
                completedQuestionStep && completedQuestionStep.length >= 1
                  ? colors.decorative.green
                  : colors.light.lightGray,
            },
          ]}
        />
      </View>
      <View style={styles.stepIndicator}>
        <StepIndicator
          customStyles={stepIndicatorStyles}
          stepCount={6}
          renderLabel={({ label }) => renderPage((label as unknown) as IStep)}
          direction="vertical"
          currentPosition={assessment.completedQuestionStep + 1}
          labels={steppers.map((item: any) => item)}
        />
      </View>
    </View>
  );
};

export default StepProgress;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  stepIndicator: {
    paddingLeft: 18,
    paddingBottom: 2,
    marginBottom: 3,
    height: Dimensions.get("window").height / 2,
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
    width: "96%",
    paddingVertical: 20,
  },
  title: {
    fontSize: 20,
    textAlign: "left",
    color: "#333333",
    paddingVertical: 0,
    fontWeight: "600",
  },
  body: {
    fontSize: 15,
    color: "#606060",
    lineHeight: 24,
    marginRight: 8,
  },
  verticalLine: {
    top: 84,
    position: "absolute",
    left: 30.5,
    borderRightColor: colors.light.lightGray,
    borderRightWidth: 3,
    height: 35,
    flex: 1,
  },
});
