import { questionsCommercial } from "@src/consts/questionsCommercial";
import { IQuestion, IQuestions, TypeQuestion } from "@src/consts/types";
import { flattenQuestion, NestedItem } from "@src/utils/flattenQuestion";
import { groupQuestion } from "@src/utils/groupQuestion";
import { useCallback, useState } from "react";
import { ImageSourcePropType } from "react-native";
const imageList: Record<
  string,
  ImageSourcePropType | string | number | undefined
> = {
  "THE PREMISES": require("@src/assets/images/questionImages/premises.png"),
  "THE OCCUPANTS": require("@src/assets/images/questionImages/occupants.png"),
  "Occupants especially at Risk from Fire": require("@src/assets/images/questionImages/occupantsRisk.png"),
  "FIRE LOSS EXPERIENCE": require("@src/assets/images/questionImages/fire.png"),
  "OTHER RELEVANT INFORMATION": require("@src/assets/images/questionImages/info.png"),
  "RELEVANT FIRE SAFETY LEGISLATION": require("@src/assets/images/questionImages/fireSafe.png"),
  "ELECTRICAL SOURCES OF IGNITION": require("@src/assets/images/questionImages/electrical.png"),
  SMOKING: require("@src/assets/images/questionImages/smoking.png"),
};
export const useData = (type?: IQuestions["type"]) => {
  const [isCollapsedQuestionBlock, setIsCollapsed] = useState<
    Record<TypeQuestion, boolean>
  >({
    "GENERAL INFORMATION": false,
    "FIRE HAZARDS AND THEIR ELIMINATION OR CONTROL": false,
    "FIRE PROTECTION MEASURES": false,
    "MANAGEMENT OF FIRE SAFETY": false,
  });
  const [isCollapsedQuestionSection, setIsCollapsedQuestionSection] = useState<
    Record<IQuestion["header"], boolean>
  >({
    "THE PREMISES": false,
    "THE OCCUPANTS": false,
    "Occupants especially at Risk from Fire": false,
    "FIRE LOSS EXPERIENCE": false,
    "OTHER RELEVANT INFORMATION": false,
    "RELEVANT FIRE SAFETY LEGISLATION": false,
    "ELECTRICAL SOURCES OF IGNITION": false,
    SMOKING: false,
  });
  const questionList = groupQuestion(
    flattenQuestion(questionsCommercial.map((questions) => questions.questions))
  );
  console.log("🚀 ~ useData ~ questionList:", questionList);
  const questionTypeList = questionsCommercial.map((question) => question.type);
  // const questionsImageList = questionsCommercial.map(
  //   (question,index) => question.questions[que[index]][index]
  // );
  const onCollapsedQuestionBlock = useCallback(
    (key: TypeQuestion) => {
      setIsCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [setIsCollapsed]
  );
  const onCollapsedQuestionSection = useCallback(
    (key: IQuestion["header"]) => {
      setIsCollapsedQuestionSection((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [setIsCollapsedQuestionSection]
  );

  return {
    questionList,
    questionTypeList,
    imageList,
    isCollapsedQuestionSection,
    isCollapsedQuestionBlock,
    onCollapsedQuestionBlock,
    onCollapsedQuestionSection,
  };
};
