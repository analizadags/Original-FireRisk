import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type { RootState } from "../rootReducer";
import type {
  AssessmentState,
  IAnswersTheQuestions,
  IAssessment,
} from "./assessment.types";
import { TypeQuestion } from "@src/consts/types";

const initialState: AssessmentState = {
  assessment: {},
  isCompleted: false,
  showDeleteAssessmentModal: false,
  deleteAssessmentId: "",
  countQuestion: 0,
};

export const assessmentSlice = createSlice({
  name: "assessment",
  initialState,
  reducers: {
    setAssessment: (state, action: PayloadAction<IAssessment>) => {
      return { ...state, assessment: action.payload };
    },
    setTypeAssessment: (state, action: PayloadAction<IAssessment["type"]>) => {
      return {
        ...state,
        assessment: { ...state.assessment, type: action.payload },
      };
    },
    setPurchaseOptions: (
      state,
      action: PayloadAction<IAssessment["purchaseOptions"]>
    ) => {
      return {
        ...state,
        assessment: { ...state.assessment, purchaseOptions: action.payload },
      };
    },
    setCountryAssessment: (
      state,
      action: PayloadAction<IAssessment["country"]>
    ) => {
      return {
        ...state,
        assessment: { ...state.assessment, country: action.payload },
      };
    },
    setPremisesAssessment: (
      state,
      action: PayloadAction<IAssessment["premises"]>
    ) => {
      return {
        ...state,
        assessment: { ...state.assessment, premises: action.payload },
      };
    },
    setStatusProgress: (
      state,
      action: PayloadAction<IAssessment["status"]>
    ) => {
      ("");
      return {
        ...state,
        assessment: { ...state.assessment, status: action.payload },
      };
    },
    setAssessmentAnswers: (
      state,
      action: PayloadAction<{
        answersTheQuestions: IAnswersTheQuestions;
      }>
    ) => {
      state.assessment = {
        ...state.assessment,
        answersTheQuestions: {
          ...state.assessment.answersTheQuestions,
          ...action.payload.answersTheQuestions,
        },
        countAnswer: !isNaN(state.assessment.countAnswer)
          ? state.assessment.countAnswer + 1
          : 1,
      };
    },

    setAssessmentQuestionStepToCompleted: (
      state,
      action: PayloadAction<number>
    ) => {
      state.assessment = {
        ...state.assessment,
        completedQuestionStep: action.payload,
      };
    },
    setShowDeleteAssessmentModal: (
      state,
      action: PayloadAction<{ show: boolean; id: string }>
    ) => {
      state.showDeleteAssessmentModal = action.payload.show;
      state.deleteAssessmentId = action.payload.id;
    },
    setAssessmentNegativeAnswer: (
      state,
      action: PayloadAction<{ negativeAnswer: IAnswersTheQuestions }>
    ) => {
      state.assessment = {
        ...state.assessment,
        ["negativeAnswer"]: {
          ...state?.assessment?.negativeAnswer,
          ...action.payload.negativeAnswer,
        },
      };
    },
  },
});

//Actions
export const {
  setAssessment,
  setTypeAssessment,
  setPurchaseOptions,
  setCountryAssessment,
  setPremisesAssessment,
  setStatusProgress,
  setAssessmentNegativeAnswer,
  setAssessmentAnswers,
  setAssessmentQuestionStepToCompleted,
  setShowDeleteAssessmentModal,
} = assessmentSlice.actions;

//Selects
export const selectType = (state: RootState) =>
  state.assessment.assessment?.type;

export const selectCountry = (state: RootState) =>
  state.assessment.assessment?.country;

export const selectPremises = (state: RootState) =>
  state.assessment.assessment?.premises;

export const selectCurrentAssessment = (state: RootState) =>
  state.assessment.assessment;

export const selectNegativeAnswers = (state: RootState) =>
  state.assessment.assessment.negativeAnswer;

export const selectPurchaseOptions = (state: RootState) =>
  state.assessment.assessment?.purchaseOptions;

export const selectShowDeleteAssessmentModal = (state: RootState) =>
  state.assessment.showDeleteAssessmentModal;

export const selectDeleteId = (state: RootState) =>
  state.assessment.deleteAssessmentId;

export default assessmentSlice.reducer;
