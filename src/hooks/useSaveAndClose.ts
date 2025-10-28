import { useNavigation } from "@react-navigation/native";
import { AddAssessmentProp } from "@src/navigation/AddAssessmentStack.types";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  editAssessmentSelect,
  selectAssessment_1,
} from "@src/store/slice/assessment_1";
import { useCallback } from "react";

export const useSaveAndClose = () => {
  const navigation = useNavigation<AddAssessmentProp["navigation"]>();
  const dispatch = useAppDispatch();
  const assessment = useAppSelector(selectAssessment_1);
  const handleSaveAndClose = useCallback(() => {
    dispatch(editAssessmentSelect(assessment));
    navigation.navigate("LandingPage");
  }, [navigation]);

  return handleSaveAndClose;
};
