import { IQuestion, TypeAnswer } from "@src/consts/types";
import { IAdditionalAnswersTheQuestions } from "@src/store/slice/assessment.types";
import { IAnswerQuestionStore } from "@src/store/slice/questionSlice";

export interface ITypeAnswerYF {
  icon: (isActive: boolean) => JSX.Element;
  title: string;
}
export interface AnswerTheQuestionProp {
  question: string;
  currentAnswers: IAnswerQuestionStore[] | null;
  listAnswer?: IQuestion[];
  section: string;
  typeAnswer: TypeAnswer;
  answer: IAnswerQuestionStore;
  moreAnswer: any;
  handleInputAnswer: (answer: string, questionKey: string) => void;
  handleAdditionalAnswer: (_additional: IAdditionalAnswersTheQuestions) => void;
  handleMoreAnswer: (moreAnswer: string, key: string) => void;
}
