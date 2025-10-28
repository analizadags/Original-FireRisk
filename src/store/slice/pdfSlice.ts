import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../rootReducer";

interface PdfState {
  filePath: string;
}

const initialState: PdfState = {
  filePath: "",
};

export const pdfSlice = createSlice({
  name: "pdf",
  initialState,
  reducers: {
    setPdfFilePath: (state, action: PayloadAction<string>) => {
      state.filePath = action.payload;
    },
  },
});

export const { setPdfFilePath } = pdfSlice.actions;

export const selectPdfFilePath = (state: RootState) => state.pdf.filePath;

export default pdfSlice.reducer;
