import { RootState } from "./../rootReducer";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type {
  AssessmentsState,
  IAnswersTheQuestions,
  IAssessment,
} from "./assessment.types";
import type { TypeQuestion } from "@src/consts/types";

const initialState: AssessmentsState = {
  assessments: [],
};
export const assessmentsSlice = createSlice({
  name: "assessments",
  initialState,
  reducers: {
    addAssessmentToList: (state, action: PayloadAction<IAssessment>) => {
      return {
        ...state,
        assessments: [
          ...state.assessments.filter(
            (assessment) => assessment.id !== action.payload.id
          ),
          action.payload,
        ],
      };
    },
    editAssessment: (state, action: PayloadAction<IAssessment>) => {
      return {
        ...state,
        assessments: [
          ...state.assessments.filter((assessment) =>
            assessment.id.includes(action.payload.id)
          ),
          action.payload,
        ],
      };
    },
    addAssessmentStatus: (
      state,
      action: PayloadAction<{
        id: IAssessment["id"];
        status: IAssessment["status"];
      }>
    ) => {
      state.assessments = state.assessments.map((assessment) =>
        assessment.id === action.payload.id
          ? { ...assessment, status: action.payload.status }
          : assessment
      );
    },
    addAssessmentAnswers: (
      state,
      action: PayloadAction<{
        answersTheQuestions: IAnswersTheQuestions;
        id: IAssessment["id"];
        countAnswer: number;
      }>
    ) => {
      state.assessments = state.assessments.map((assessment: IAssessment) =>
        assessment.id.includes(action.payload.id)
          ? {
              ...assessment,
              answersTheQuestions: {
                ...assessment.answersTheQuestions,
                ...action.payload.answersTheQuestions,
              },
              countAnswer: action.payload.countAnswer,
            }
          : assessment
      );
    },
    addAssessmentQuestionStepToCompleted: (
      state,
      action: PayloadAction<{
        typeQuestion: TypeQuestion;
        id: IAssessment["id"];
      }>
    ) => {
      state.assessments = state.assessments.map((assessment) =>
        assessment.id === action.payload.id
          ? {
              ...assessment,
              completedQuestionStep: [
                ...assessment.completedQuestionStep,
                action.payload.typeQuestion,
              ],
            }
          : assessment
      );
    },
    deleteAssessment: (state, action: PayloadAction<{ id: string }>) => {
      const currentAssessment = state.assessments.filter(
        (value) => value?.id !== action.payload.id
      );
      return {
        ...state,
        assessments: currentAssessment,
      };
    },
  },
});
export const {
  addAssessmentToList,
  addAssessmentAnswers,
  addAssessmentStatus,
  addAssessmentQuestionStepToCompleted,
  deleteAssessment,
  editAssessment,
} = assessmentsSlice.actions;
export const selectAssessments = (state: RootState) =>
  state.assessments.assessments;

export const selectAssessmentAnswers = (state: RootState) =>
  Object.values({ ...state.assessments.assessments })?.flat(0);
export default assessmentsSlice.reducer;
