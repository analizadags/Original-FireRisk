import { useNavigation } from "@react-navigation/native";
import { QuestionStackProp } from "@src/navigation/QuestionStack.type";
import { useCallback } from "react";

export const useData = () => {
  const navigation = useNavigation<QuestionStackProp["navigation"]>();

  const onViewSummary = useCallback(() => {
    navigation.navigate("SummaryReport");
  }, []);

  return { onViewSummary };
};
