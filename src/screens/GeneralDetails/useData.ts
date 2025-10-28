import {
  IAnswerQuestionStore,
  selectCountQuestion,
} from "./../../store/slice/questionSlice";
import { questionsCommercial } from "@src/consts/questionsCommercial";
import { createContext, useCallback, useEffect, useState } from "react";

import type { IQuestion, IQuestions } from "@src/consts/types";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  selectAnswers,
  setCountQuestion,
} from "@src/store/slice/questionSlice";
import { useSaveAndClose } from "../../hooks/useSaveAndClose";
export interface IQuestionContext {
  questionData: {
    currentAnswers: IAnswerQuestionStore[] | null;
    progress: number;
    currentQuestion: number;
    type: IQuestions["type"];
    questions: IQuestions;
    handleSaveAndClose: (questionSection: IQuestion["section"]) => void;
    handleNextQuestion: () => void;
    handlePrevQuestion: () => void;
    handleSkip: () => void;
  };
}

export const QuestionsContext = createContext<IQuestionContext | null>(null);

export const useData = () => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const handleSaveAndClose = useSaveAndClose();
  const dispatch = useAppDispatch();
  const currentAnswers = useAppSelector(selectAnswers);
  const currentCountQuestion = useAppSelector(selectCountQuestion);

  const questionList = questionsCommercial.find(
    (question) => question.type === "General details"
  );

  const handleNextQuestion = useCallback(() => {
    currentQuestion < currentCountQuestion &&
      setCurrentQuestion(currentQuestion + 1);
  }, [currentQuestion]);

  const handlePrevQuestion = useCallback(() => {
    currentQuestion !== 0 && setCurrentQuestion(currentQuestion - 1);
  }, [currentQuestion]);

  useEffect(() => {
    questionList?.questions &&
      dispatch(
        setCountQuestion(
          [...Object.values(questionList?.questions)].flat().length
        )
      );
  }, [questionList]);

  return {
    answers: currentAnswers,
    currentQuestion,
    questionList,
    questionHeader: questionList?.type,
    handlePrevQuestion,
    handleSaveAndClose,
    handleNextQuestion,
  };
};
