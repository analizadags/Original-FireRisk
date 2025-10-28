import { useNavigation } from "@react-navigation/native";
import { questionsCommercial } from "@src/consts/questionsCommercial";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  selectAnswers,
  selectCountQuestion,
  addCountQuestion,
} from "@src/store/slice/questionSlice";
import { useCallback, useEffect, useState } from "react";

import type { QuestionStackProp } from "@src/navigation/QuestionStack.type";
import type { IQuestion } from "@src/consts/types";
import { useSaveAndClose } from "@src/hooks/useSaveAndClose";
import { addAssessmentStatus } from "@src/store/slice/assessmentsSlice";
import { selectCurrentAssessment } from "@src/store/slice/assessmentSlice";

export const useData = () => {
  const handleSaveAndClose = useSaveAndClose();
  const dispatch = useAppDispatch();
  const navigation = useNavigation<QuestionStackProp["navigation"]>();
  const currentCountQuestion = useAppSelector(selectCountQuestion);
  const currentAnswers = useAppSelector(selectAnswers);
  const assessment = useAppSelector(selectCurrentAssessment);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const questionList = questionsCommercial.find(
    (question) =>
      question.type === "FIRE HAZARDS AND THEIR ELIMINATION OR CONTROL"
  );

  const handleNextQuestion = useCallback(() => {
    if (currentQuestion < currentCountQuestion)
      setCurrentQuestion(currentQuestion + 1);
    else {
      dispatch(addAssessmentStatus({ id: assessment.id, status: 0.5 }));
    }
  }, [currentQuestion]);

  const handlePrevQuestion = useCallback(() => {
    currentQuestion !== 0 && setCurrentQuestion(currentQuestion - 1);
  }, [currentQuestion]);

  useEffect(() => {
    questionList?.questions &&
      currentAnswers &&
      dispatch(
        addCountQuestion(
          [...Object.values(questionList?.questions)].flat().length +
            currentAnswers?.length
        )
      );
  }, [questionList, dispatch]);

  return {
    answers: currentAnswers,
    questionList,
    questionHeader: questionList?.type,
    currentQuestion,
    handleSaveAndClose,
    handleNextQuestion,
    handlePrevQuestion,
  };
};
