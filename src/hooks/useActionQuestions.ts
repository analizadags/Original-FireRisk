import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSaveAndClose } from "./useSaveAndClose";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  addCountQuestion,
  IAnswerQuestionStore,
  selectAnswers,
  selectCountQuestion,
} from "@src/store/slice/questionSlice";
import { questionsCommercial } from "@src/consts/questionsCommercial";
import type { IQuestion, IQuestions } from "@src/consts/types";
import { setStatusProgress } from "@src/store/slice/assessmentSlice";
export interface IQuestionContext {
  questionData: {
    currentAnswers: IAnswerQuestionStore[] | null;
    progress: number;
    currentQuestion: number;
    type: IQuestions["type"];
    questions: IQuestions;
    visiblePrevBtn: boolean;
    handleSaveAndClose: (questionSection: IQuestion["section"]) => void;
    handleNextQuestion: () => void;
    handlePrevQuestion: () => void;
  };
}

export const QuestionsContext = createContext<IQuestionContext | null>(null);

export const useActionQuestions = (typeList: IQuestions["type"]) => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const handleSaveAndClose = useSaveAndClose();
  const dispatch = useAppDispatch();
  const currentAnswers = useAppSelector(selectAnswers);
  const currentCountQuestion = useAppSelector(selectCountQuestion);

  const questionList = useMemo<IQuestions | undefined>(() => {
    return questionsCommercial.find((question) => question.type === typeList);
  }, [questionsCommercial, typeList]);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestion < currentCountQuestion) {
      setCurrentQuestion(currentQuestion + 1);
    }
  }, [currentQuestion]);

  const handlePrevQuestion = useCallback(() => {
    currentQuestion !== 0 && setCurrentQuestion(currentQuestion - 1);
  }, [currentQuestion]);

  useEffect(() => {
    questionList?.questions &&
      dispatch(
        addCountQuestion(
          [...Object.values(questionList?.questions)].flat().length
        )
      );
  }, [questionList]);
  return {
    currentAnswers,
    currentQuestion,
    questionList,
    questionHeader: questionList?.type,
    visiblePrevBtn: currentQuestion > 0,
    handlePrevQuestion,
    handleNextQuestion,
    handleSaveAndClose,
  };
};
