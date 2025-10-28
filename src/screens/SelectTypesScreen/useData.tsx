import { useNavigation } from "@react-navigation/native";
import { useHiddenBottomTab } from "@src/hooks/useHiddenBottomTab";
import {
  AddAssessmentProp,
  AddAssessmentStackParamList,
} from "@src/navigation/AddAssessmentStack.types";
import { useAppDispatch } from "@src/store/hooks";
import { setAssessmentType } from "@src/store/slice/assessment_1";
import { setTypeAssessment } from "@src/store/slice/assessmentSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
export type AssessmentType = "Residential" | "Commercial";
export interface IDefaultAssessmentTypesValue {
  selectedType: AssessmentType | string;
}
export const useData = () => {
  const {
    control,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<IDefaultAssessmentTypesValue>();
  const [isVisibleCancelModal, setIsVisibleCancelModal] = useState<boolean>(
    false
  );
  const navigation = useNavigation<AddAssessmentProp["navigation"]>();
  const dispatch = useAppDispatch();
  const types = ["Commercial", "Residential"];
  const onClose = useCallback(() => {
    setIsVisibleCancelModal(true);
  }, []);
  const onContinue = useCallback(() => {
    navigation.push("SelectCountry");
    dispatch(setTypeAssessment(getValues("selectedType") as AssessmentType));
    dispatch(setAssessmentType(getValues("selectedType") as AssessmentType));
  }, [getValues]);

  useHiddenBottomTab(false, false);
  return {
    control,
    isVisibleCancelModal,
    selectedType: getValues("selectedType"),
    types,
    onContinue,
    onClose,
  };
};
