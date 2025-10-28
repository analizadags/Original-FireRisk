import { createSlice } from "@reduxjs/toolkit";

import type { TypeQuestion } from "./../../consts/types";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../rootReducer";

export type IAnswerQuestionStore = Record<string, Record<string, string>>;
export interface QuestionState {
  answers: IAnswerQuestionStore[] | null;
  countsQuestion: number;
  completedQuestionStep: Partial<TypeQuestion[]>;
}
const initialState: QuestionState = {
  // answers: [{ section: "", answer: "", completed: false }],
  answers: null,
  countsQuestion: 0,
  completedQuestionStep: [],
};
export const questionSlice = createSlice({
  name: "questions",
  initialState,
  reducers: {
    addCountQuestion: (state, action: PayloadAction<number>) => {
      state.countsQuestion = action.payload;
    },
    addAnswer: (state, action: PayloadAction<IAnswerQuestionStore>) => {
      state.answers = state.answers
        ? [...state.answers, action.payload]
        : [action.payload];
    },
    addQuestionStepToCompleted: (
      state,
      action: PayloadAction<TypeQuestion>
    ) => {
      state.completedQuestionStep = [
        ...state.completedQuestionStep.filter(
          (step) => step !== action.payload
        ),
        action.payload,
      ];
    },
  },
});
export default questionSlice.reducer;
export const selectAnswers = (store: RootState) => store.questions.answers;
export const selectCountQuestion = (store: RootState) =>
  store.questions.countsQuestion;
export const selectCompletedQuestionStep = (store: RootState) =>
  store.questions.completedQuestionStep;
export const { addAnswer, addCountQuestion, addQuestionStepToCompleted } =
  questionSlice.actions;
