import { TypeQuestion } from "@src/consts/types";
import type { IPurchaseOptions } from "@src/screens/PurchaseOptions/useData";
import type { AssessmentType } from "@src/screens/SelectTypesScreen/useData";
import type { Country } from "react-native-country-picker-modal";

export type IStatusProgress = number | "completed";
export type IAnswersTheQuestions = Record<string, string>;
export interface IAdditionalAnswersTheQuestions {
  type?: "y" | "n" | "n/a" | "unknown";
  section: string;
  answer: string;
  timeRequired?: 1 | 2 | 3;
}

export interface IPremises {
  address: string;
  namePremises: string;
  city: string;
  postCode: string;
  photo: string;
  responsiblePerson: string;
  personsConsulted: string;
  progress: number;
  assessor: string;
  reportValidatedBy: string;
  dateFireRiskAssessment: Date;
  datePreviousFireRiskAssessment: Date;
  suggestedDateForReview: Date;
}
export interface IAssessment {
  type: AssessmentType;
  propertyType: AssessmentType;
  purchaseOptions: IPurchaseOptions;
  country: Country;
  name: string;
  premises: IPremises;
  id: string;
  negativeAnswer: IAnswersTheQuestions[];
  answersTheQuestions: IAnswersTheQuestions;
  dateOfAssessment: Date;
  additionalAnswerTheQuestion: IAdditionalAnswersTheQuestions[];
  completedQuestionStep: number;
  countAnswer: number;
  status: number;
  completed: boolean;
}
export interface AssessmentState {
  // Define a type for the slice state
  assessment: IAssessment | any;
  isCompleted: boolean;
  showDeleteAssessmentModal: boolean;
  countQuestion: number;
  deleteAssessmentId: IAssessment["id"];
}
export interface IAddressPremises {
  address: string;
  city: string;
  postCode: string;
}
export interface AssessmentsState {
  assessments: IAssessment[] | any[];
}
