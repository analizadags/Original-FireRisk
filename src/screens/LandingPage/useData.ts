import { useNavigation, useRoute } from "@react-navigation/native";
import { useHiddenBottomTab } from "@src/hooks/useHiddenBottomTab";
import {
  AddAssessmentLandingPageProp,
  AddAssessmentProp,
} from "@src/navigation/AddAssessmentStack.types";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import { selectPremises } from "@src/store/slice/assessmentSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useCallback } from "react";
import { selectCurrentAssessment } from "../../store/slice/assessmentSlice";
import { IPremises } from "@src/store/slice/assessment.types";
import {
  selectAnswers,
  selectCompletedQuestionStep,
} from "@src/store/slice/questionSlice";
import { selectAssessmentAnswers } from "@src/store/slice/assessmentsSlice";
import {
  cleanAssessment,
  selectAssessment_1,
  selectAssessmentPremise,
  selectCompletedAnswerTheQuestionStep,
} from "@src/store/slice/assessment_1";

export const useData = () => {
  const navigation = useNavigation<AddAssessmentProp["navigation"]>();
  const dispatch = useAppDispatch();
  const assessment = useAppSelector(selectAssessment_1);
  console.log("🚀 ~ useData ~ assessment:", assessment);
  // useRoute<AddAssessmentLandingPageProp["route"]>().params?.screen;
  const currentPremises =
    assessment?.premises ?? (useAppSelector(selectPremises) as IPremises);
  const currentStepDone = useAppSelector(selectCompletedAnswerTheQuestionStep);

  const onHome = useCallback(() => {
    navigation.navigate("SelectTypesScreen");
    setTimeout(() => {
      dispatch(cleanAssessment());
    }, 500);
  }, [dispatch]);

  const onEditAssessment = useCallback(() => {
    navigation.navigate("BasicDetailsAssessment", {
      assessmentId: assessment.id,
    });
  }, []);

  useHiddenBottomTab(true, false);
  return {
    activeButton: currentStepDone >= 6,
    currentStepDone,
    assessment,
    currentPremises,
    onHome,
    onEditAssessment,
  };
};
