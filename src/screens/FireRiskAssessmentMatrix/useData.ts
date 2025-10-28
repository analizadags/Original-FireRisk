import { useNavigation } from "@react-navigation/native";
import { useSaveAndClose } from "@src/hooks/useSaveAndClose";
import { QuestionStackProp } from "@src/navigation/QuestionStack.type";
import { useCallback } from "react";

export const useData = () => {
  const navigation = useNavigation<QuestionStackProp["navigation"]>();
  const onSaveAndClose = useSaveAndClose();

  const onPrev = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);
  const onGoActionPlan = useCallback(() => {
    navigation.navigate("FireActionPlan");
  }, [navigation]);
  return { onPrev, onGoActionPlan, onSaveAndClose };
};
