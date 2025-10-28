import { ContinueEditIcon } from "@src/assets/icons/ContinueEditIcon";
import {
  setAssessment,
  setShowDeleteAssessmentModal,
} from "@src/store/slice/assessmentSlice";
import { DeleteIcon } from "@src/assets/icons/DeleteIcon";
import { useAppDispatch } from "@src/store/hooks";
import { deleteAssessment } from "@src/store/slice/assessmentsSlice";
import { useNavigation } from "@react-navigation/native";
import { LogBox } from "react-native";
import { setAssessmentSelect } from "@src/store/slice/assessment_1";

import { IOptionsMenu } from "../../wrappers/MenuWrapper/MenuWrapper";
import type { IAssessment } from "@src/store/slice/assessment.types";
import type {
  AddAssessmentLandingPageProp,
  AddAssessmentProp,
} from "@src/navigation/AddAssessmentStack.types";

LogBox.ignoreLogs([
  "Non-serializable values were found in the navigation state",
]);

export const useData = (assessment: IAssessment) => {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<AddAssessmentLandingPageProp["navigation"]>();

  const imgPath =
    assessment.type === "Commercial"
      ? require("@src/assets/images/Commercial.png")
      : require("@src/assets/images/Residential.png");

  const menuOptions: IOptionsMenu[] = [
    {
      icon: ContinueEditIcon,
      label: "Continue",
      onSelect: () => {
        dispatch(setAssessmentSelect(assessment));
        dispatch(setAssessment(assessment));
        navigation.navigate("AddAssessmentStack", {
          screen: "LandingPage",
        });
      },
    },
    {
      icon: DeleteIcon,
      label: "Delete",
      onSelect: () => {
        dispatch(
          setShowDeleteAssessmentModal({ show: true, id: assessment.id })
        );
      },
    },
  ];
  return { imgPath, menuOptions };
};
