import { useNavigation } from "@react-navigation/native";
import { useHiddenBottomTab } from "@src/hooks/useHiddenBottomTab";
import { AddAssessmentProp } from "@src/navigation/AddAssessmentStack.types";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import { setAssessmentCountry } from "@src/store/slice/assessment_1";
import {
  selectType,
  setCountryAssessment,
} from "@src/store/slice/assessmentSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Country } from "react-native-country-picker-modal";
export interface IDefaultAssessmentCountryValues {
  country: Country;
}
export const useData = () => {
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors, isDirty },
  } = useForm<IDefaultAssessmentCountryValues>({ mode: "all" });
  const selectedType = useAppSelector(selectType);
  const dispatch = useAppDispatch();
  useHiddenBottomTab(true, false);
  const navigation = useNavigation<AddAssessmentProp["navigation"]>();
  const [visibleCountryPicker, setVisibleCountryPicker] =
    useState<boolean>(false);
  const onEditType = useCallback(() => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "SelectTypeScreen",
      actionType: "POP",
    });
  }, []);
  const onOpenCountryPicker = useCallback(() => {
    setVisibleCountryPicker(true);
  }, []);
  const onCloseCountryPicker = useCallback(() => {
    setVisibleCountryPicker(false);
  }, []);
  const onContinue = handleSubmit(
    useCallback((data) => {
      dispatch(setCountryAssessment(data.country));
      dispatch(setAssessmentCountry(data.country));
      dispatchNavigation({
        dispatch: navigation.dispatch,
        route: "BasicDetailsAssessment",
        actionType: "PUSH",
      });
    }, [])
  );
  return {
    isDirty,
    selectedCountry: getValues(),
    control,
    selectedType,
    visibleCountryPicker,
    onContinue,
    onCloseCountryPicker,
    onOpenCountryPicker,
    onEditType,
  };
};
