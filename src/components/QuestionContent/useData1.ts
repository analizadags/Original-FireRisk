import { useCallback, useContext, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { QuestionsContext } from "@src/hooks/useActionQuestions";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  selectAssessment_1,
  setAssessmentAnswerTheQuestion,
} from "@src/store/slice/assessment_1";

import type { IQuestionContext } from "@src/hooks/useActionQuestions";
import type { QuestionStackProp } from "@src/navigation/QuestionStack.type";
export const useData1 = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<QuestionStackProp["navigation"]>();
  const assessment = useAppSelector(selectAssessment_1);
  const currentAnswer = assessment.answersTheQuestions;
  const { questionData } = useContext<IQuestionContext | null>(
    QuestionsContext
  ) as IQuestionContext;
  const [answers, setAnswer] = useState<Record<string, string>>({});
  const [moreAnswer, setMoreAnswer] = useState<Record<string, string>>();

  const [
    question,
    type,
    header,
    clause,
    icon,
    section,
    listAnswer,
    typeAnswer,
    visiblePrevBtn,
  ]: string[] = [
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.question,
    questionData.type,
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.header,
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.clause,
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.icon,
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.section,
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.listAnswerLabels || [""],
    Object.values(questionData.questions)[0][questionData.currentQuestion]
      ?.typeAnswer,
    questionData.visiblePrevBtn,
  ];

  const onInput = useCallback(
    (answer: string, key: string) => {
      dispatch(
        setAssessmentAnswerTheQuestion({
          answersTheQuestions: { ...answers, [key]: answer },
        })
      );
    },
    [answers]
  );

  const onInputMoreAnswer = useCallback((moreAnswer: string, key: string) => {
    setMoreAnswer((prev) => ({ ...prev, [key]: moreAnswer }));
  }, []);

  const onAdditionalAnswer = useCallback(() => {}, []);

  const onAddAnswer = useCallback(() => {
    questionData.handleNextQuestion();
  }, [dispatch, listAnswer, answers]);

  return {
    assessment,
    questionData,
    question,
    type,
    header,
    clause,
    icon,
    section,
    listAnswer,
    typeAnswer,
    moreAnswer,
    answer: answers,
    currentAnswer,
    visiblePrevBtn,
    disabledNextBtn: Object.keys(answers).length !== 0,
    onInputMoreAnswer,
    onInput,
    onAdditionalAnswer,
    onAddAnswer,
  };
};
