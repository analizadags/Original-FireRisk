import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../rootReducer";

interface AppState {
  isOnBoard: boolean;
  hiddenBottomTab: boolean;
}

const initialState: AppState = {
  isOnBoard: false,
  hiddenBottomTab: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setIsOnBoard: (state) => {
      state.isOnBoard = true;
    },
    toggleBottomTab: (
      state,
      action: PayloadAction<AppState["hiddenBottomTab"]>
    ) => {
      state.hiddenBottomTab = action.payload;
    },
  },
});

export const { setIsOnBoard, toggleBottomTab } = appSlice.actions;

export const selectIsOnBoard = (state: RootState) => state.app.isOnBoard;

export const selectHiddenBottomTab = (state: RootState) =>
  state.app.hiddenBottomTab;

export default appSlice.reducer;
