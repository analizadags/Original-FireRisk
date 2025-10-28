import { useNavigation } from "@react-navigation/native";
import { DashboardStackProps } from "@src/navigation/DashboardStack.types";
import { TabNavigationProp } from "@src/navigation/TabNavigation.types";
import { useAppSelector } from "@src/store/hooks";
import { selectAssessmentList } from "@src/store/slice/assessment_1";
import { selectAssessments } from "@src/store/slice/assessmentsSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useCallback } from "react";

export type TypeRisk = "Commercial" | "Residential";
export interface IAssessments {
  typeRisk: TypeRisk;
  datePurchases: Date;
  id: string;
}
export const useData = () => {
  const assessments = useAppSelector(selectAssessmentList);
  const navigation = useNavigation<DashboardStackProps["navigation"]>();
  const tabNavigation = useNavigation<TabNavigationProp["navigation"]>();

  const onViewAll = useCallback(() => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "AllPurchasesScreen",
      actionType: "PUSH",
    });
  }, []);
  const onAddAssessment = useCallback(() => {
    tabNavigation.jumpTo("AddAssessmentStack");
  }, []);

  return { assessments, onAddAssessment, onViewAll };
};
