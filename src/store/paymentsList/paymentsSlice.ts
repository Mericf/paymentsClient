import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { initialPaymentsState, paymentsAdapter } from "./paymentsState";
import type {
  PaymentsFetchFailedPayload,
  PaymentsFetchRequestedPayload,
  PaymentsFetchSucceededPayload,
} from "./types";

export const paymentsSlice = createSlice({
  name: "payments",
  initialState: initialPaymentsState,
  reducers: {
    fetchRequested(
      state,
      action: PayloadAction<PaymentsFetchRequestedPayload>
    ) {
      void action;
      state.status = state.ids.length > 0 ? "success" : "loading";
      state.error = null;
    },
    fetchSucceeded(
      state,
      action: PayloadAction<PaymentsFetchSucceededPayload>
    ) {
      state.status = "success";
      paymentsAdapter.setAll(state, action.payload.payments);
      state.totalAmountLeftToPay = action.payload.total_amount_left_to_pay;
      state.fetchedAt = Date.now();
    },
    fetchFailed(state, action: PayloadAction<PaymentsFetchFailedPayload>) {
      state.status = "error";
      state.error = action.payload;
    },
    autoRefetchStarted(state) {
      void state;
    },
    autoRefetchStopped(state) {
      void state;
    },
  },
});

export const paymentsActions = paymentsSlice.actions;
export const paymentsReducer = paymentsSlice.reducer;
