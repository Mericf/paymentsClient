import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import { paymentsAdapter } from "./paymentsState";

export const selectPaymentsState = (state: RootState) => state.payments;
const adapterSelectors = paymentsAdapter.getSelectors(selectPaymentsState);

export const selectPayments = adapterSelectors.selectAll;
export const selectPaymentById = adapterSelectors.selectById;
export const selectPaymentsStatus = (state: RootState) => state.payments.status;
export const selectPaymentsError = (state: RootState) => state.payments.error;
export const selectTotalAmountLeftToPay = (state: RootState) =>
  state.payments.totalAmountLeftToPay;

export const selectPaymentsCount = createSelector(
  adapterSelectors.selectTotal,
  (total) => total
);
