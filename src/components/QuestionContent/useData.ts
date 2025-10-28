import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import {
  selectCurrentAssessment,
  setAssessmentAnswers,
  setAssessmentNegativeAnswer,
  setAssessmentQuestionStepToCompleted,
  setStatusProgress,
} from "@src/store/slice/assessmentSlice";
import {
  addAssessmentAnswers,
  addAssessmentQuestionStepToCompleted,
  addAssessmentStatus,
  addAssessmentToList,
  selectAssessmentAnswers,
  selectAssessments,
} from "@src/store/slice/assessmentsSlice";
import {
  addQuestionStepToCompleted,
  IAnswerQuestionStore,
  selectAnswers,
  selectCompletedQuestionStep,
  selectCountQuestion,
} from "@src/store/slice/questionSlice";
import {
  IQuestionContext,
  QuestionsContext,
  useActionQuestions,
} from "@src/hooks/useActionQuestions";
import { calculateProgress } from "@src/utils/calculateProgress";
import type { QuestionStackProp } from "@src/navigation/QuestionStack.type";
import { steppers } from "../StepProgress/StepProgress";
import { IAssessment } from "@src/store/slice/assessment.types";
import { TypeQuestion } from "@src/consts/types";
import { IAdditionalAnswersTheQuestions } from "../../store/slice/assessment.types";
import {
  selectAssessmentCountAnswers,
  selectCompletedAnswerTheQuestionStep,
  setAdditionalAnswerTheQuestion,
  setAssessmentAnswerTheQuestion,
} from "@src/store/slice/assessment_1";

export const useData = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<QuestionStackProp["navigation"]>();

  const assessment = useAppSelector(selectCurrentAssessment);
  // const assessments = useAppSelector(selectAssessments) as IAssessment[];
  const currentCountQuestion = useAppSelector(selectCountQuestion);
  const currentAnswerCompleted = useAppSelector(selectAnswers);

  const currentQuestionStepToComplete = useAppSelector(
    selectCompletedAnswerTheQuestionStep
  );

  // const assessmentAnswers = assessments.find(
  //   (_assessment) => _assessment.id === assessment.id
  // )?.answersTheQuestions;
  // const _countAnswer = assessments.find(
  //   (_assessment) => _assessment.id === assessment.id
  // )?.countAnswer;

  const { questionData } = useContext<IQuestionContext | null>(
    QuestionsContext
  ) as IQuestionContext;

  const [answers, setAnswer] = useState<Record<string, string>>({});
  const [countAnswer, setCountAnswer] = useState<number>(0);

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

  const { currentQuestion } = useActionQuestions(type as TypeQuestion);

  const handleInput = useCallback((answer: string, key: string) => {
    setAnswer((prev) => ({ ...prev, [key]: answer }));
    if (["no", "n/a", "unknown"].includes(answer.toLocaleLowerCase()))
      dispatch(
        setAssessmentNegativeAnswer({ negativeAnswer: { [key]: answer } })
      );
  }, []);

  const handleAdditionalAnswer = useCallback(
    (text: string) => {
      dispatch(
        setAdditionalAnswerTheQuestion({ answer: text, section: section })
      );
    },
    [answers, section]
  );

  const findRouteIndex = (): number => {
    const index: number = steppers.findIndex(
      (step) => step.value.toLowerCase().includes(type.toLowerCase()) // Added parentheses here
    );
    return index;
  };

  const nextRoute = useMemo(() => {
    const index: number = findRouteIndex();
    return steppers[index + 1]?.route;
  }, [type]);

  const handleAddAnswer = useCallback(() => {
    if (countAnswer <= Object.values(questionData.questions)[0]?.length - 1) {
      answers &&
        dispatch(
          setAssessmentAnswers({
            answersTheQuestions: answers,
          })
        );
      dispatch(
        setAssessmentAnswerTheQuestion({
          answersTheQuestions: answers,
        })
      );
      questionData.handleNextQuestion();
      setCountAnswer(countAnswer + 1);
    } else {
      dispatch(setStatusProgress(0.6));
    }
    setAnswer({});
  }, [
    answers,
    assessment,
    countAnswer,
    currentCountQuestion,
    currentQuestionStepToComplete,
    navigation,
    questionData,
    navigation,
    dispatch,
  ]);

  useEffect(() => {
    const subscription = navigation.addListener("blur", () => {
      try {
        if (
          countAnswer >=
          Object.values(questionData.questions)[0]?.length - 1
        ) {
          const index = findRouteIndex();
          console.log("index", index, currentQuestionStepToComplete.length);
          dispatch(
            setAssessmentQuestionStepToCompleted(
              isNaN(currentQuestionStepToComplete)
                ? 1
                : currentQuestionStepToComplete + 1
            )
          );
          setTimeout(() => {
            dispatch(addAssessmentToList(assessment));
            navigation.push(nextRoute);
            console.log("🚀 ~ setTimeout ~ nextRoute:", nextRoute);
          }, 500);
        }
      } catch (error) {}
    });

    return subscription;
  }, [
    dispatch,
    currentCountQuestion,
    questionData,
    nextRoute,
    assessment,
    currentQuestionStepToComplete,
    countAnswer,
  ]);

  return {
    question,
    answer: answers,
    progress: calculateProgress(
      Number(currentAnswerCompleted?.length),
      currentCountQuestion
    ).toFixed(1),
    type,
    header,
    clause,
    icon,
    questionData,
    section,
    listAnswer,
    typeAnswer,
    setCountAnswer,
    visiblePrevBtn: visiblePrevBtn,
    disabledNextBtn: Object.keys(answers).length === 0,
    handleInput,
    handleAddAnswer,
    handleAdditionalAnswer,
  };
};
