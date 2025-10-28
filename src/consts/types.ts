import { ImageSourcePropType } from "react-native";

export type TypeAnswer = "all" | "y/n" | "y/n/na" | "answer";
export type TypeQuestion =
  | "GENERAL INFORMATION"
  | "FIRE HAZARDS AND THEIR ELIMINATION OR CONTROL"
  | "FIRE PROTECTION MEASURES"
  | "MANAGEMENT OF FIRE SAFETY"
  | "FIRE RISK ASSESSMENT MATRIX";
export interface IQuestion {
  header: string;
  icon: string | ImageSourcePropType | undefined;
  question: string;
  clause: string;
  typeAnswer: TypeAnswer;
  listAnswerLabels?: string[];
  section: string;
}
export interface IQuestions {
  type: TypeQuestion;
  questions: Record<string, IQuestion[]>;
}
