import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialAppState } from "./appState";

export const appSlice = createSlice({
  name: "app",
  initialState: initialAppState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
  },
});

export const appActions = appSlice.actions;
export const appReducer = appSlice.reducer;
