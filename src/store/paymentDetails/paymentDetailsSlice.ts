import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { initialState } from "./paymentDetailsState";
import type {
  PaymentDetailsFetchFailedPayload,
  PaymentDetailsFetchRequestedPayload,
  PaymentDetailsFetchSucceededPayload,
} from "./types";

export const paymentDetailsSlice = createSlice({
  name: "paymentDetails",
  initialState,
  reducers: {
    fetchRequested(
      state,
      action: PayloadAction<PaymentDetailsFetchRequestedPayload>
    ) {
      const { id } = action.payload;
      state.statusById[id] = state.entities[id] ? "success" : "loading";
      state.errorById[id] = null;
    },
    fetchSucceeded(
      state,
      action: PayloadAction<PaymentDetailsFetchSucceededPayload>
    ) {
      const { id, data } = action.payload;
      state.statusById[id] = "success";
      state.entities[id] = data;
      state.fetchedAtById[id] = Date.now();
    },
    fetchFailed(
      state,
      action: PayloadAction<PaymentDetailsFetchFailedPayload>
    ) {
      const { id, error } = action.payload;
      state.statusById[id] = "error";
      state.errorById[id] = error;
    },
  },
});

export const paymentDetailsActions = paymentDetailsSlice.actions;
export const paymentDetailsReducer = paymentDetailsSlice.reducer;
