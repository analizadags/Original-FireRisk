import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type { RootState } from "../rootReducer";
import type {
  AssessmentsState,
  AssessmentState,
  IAssessment,
  IAnswersTheQuestions,
  IAdditionalAnswersTheQuestions,
} from "./assessment.types";

const initialState: Partial<AssessmentState & AssessmentsState> = {
  assessment: null,
  assessments: [],
  showDeleteAssessmentModal: false,
  countQuestion: 0,
};

export const assessmentSlice_1 = createSlice({
  name: "assessment_1",
  initialState,
  reducers: {
    setAssessmentType: (state, action: PayloadAction<IAssessment["type"]>) => {
      return {
        ...state,
        assessment: {
          ...state.assessment,
          type: action.payload,
          id: new Date().valueOf().toString(),
        },
      };
    },
    setAssessmentCountry: (
      state,
      action: PayloadAction<IAssessment["country"]>
    ) => {
      console.log(action.payload);

      return {
        ...state,
        assessment: { ...state.assessment, country: action.payload },
      };
    },
    setAssessmentSelect: (state, action: PayloadAction<IAssessment>) => {
      state.assessment = action.payload;
    },
    cleanAssessment: (state) => {
      state.assessment = null;
    },
    editAssessmentSelect: (state, action: PayloadAction<IAssessment>) => {
      state.assessments = state.assessments?.map((_assessment) =>
        _assessment.id.includes(action.payload.id)
          ? action.payload
          : _assessment
      );
    },
    setAssessmentPremise: (
      state,
      action: PayloadAction<IAssessment["premises"]>
    ) => {
      state.assessment = { ...state.assessment, premises: action.payload };
    },
    removeAssessmentFromList: (
      state,
      action: PayloadAction<IAssessment["id"]>
    ) => {
      state.assessments =
        state.assessments &&
        [...state.assessments]?.filter(
          (assessment) => assessment.id !== action.payload
        );
    },
    setAssessmentToList: (
      state,
      action: PayloadAction<AssessmentState["assessment"]>
    ) => {
      if (
        !state.assessments?.find((assessment) =>
          assessment.id.includes(action.payload.id)
        )
      )
        state.assessments = state.assessments
          ? [...state.assessments, action.payload]
          : [action.payload];
      else
        state.assessments = [
          ...state.assessments.filter(
            (assessment) => !assessment.id.includes(action.payload.id)
          ),
          action.payload,
        ];
    },
    setAssessmentAnswerTheQuestion: (
      state,
      action: PayloadAction<{ answersTheQuestions: IAnswersTheQuestions }>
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
        status: 2,
      };
    },
    setAdditionalAnswerTheQuestion: (
      state,
      action: PayloadAction<IAdditionalAnswersTheQuestions>
    ) => {
      state.assessment = {
        ...state.assessment,
        additionalAnswerTheQuestion: {
          ...state.assessment?.additionalAnswerTheQuestion,
          ...action.payload,
        },
      };
    },
    setCurrentAssessmentQuestionStepToCompleted: (
      state,
      action: PayloadAction<number>
    ) => {
      state.assessment = {
        ...state.assessment,
        completedQuestionStep: action.payload,
      };
    },
  },
});

export const {
  setAssessmentType,
  setAssessmentCountry,
  setAssessmentPremise,
  setAssessmentAnswerTheQuestion,
  setAdditionalAnswerTheQuestion,
  setCurrentAssessmentQuestionStepToCompleted,
  setAssessmentToList,
  setAssessmentSelect,
  cleanAssessment,
  editAssessmentSelect,
  removeAssessmentFromList,
} = assessmentSlice_1.actions;

export const selectAssessment_1 = (state: RootState) =>
  state.assessment_1.assessment;

export const selectAssessmentCountAnswers = (state: RootState) =>
  state.assessment_1.assessment.countAnswer;

export const selectAssessmentPremise = (state: RootState) =>
  state.assessment_1.assessment?.premises;

export const selectAssessmentList = (state: RootState) =>
  state.assessment_1.assessments;

export const selectCompletedAnswerTheQuestionStep = (state: RootState) =>
  state.assessment.assessment.completedQuestionStep;

export default assessmentSlice_1.reducer;
