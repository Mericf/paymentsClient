import type { RootState } from "@/store/store";
import { PAYMENT_DETAILS_DURATION_VALIDITY } from "./constant";

export const selectPaymentDetailsState = (state: RootState) =>
  state.paymentDetails;

export const selectPaymentById = (state: RootState, id: string) =>
  state.paymentDetails.entities[id];

export const selectPaymentStatusById = (state: RootState, id: string) =>
  state.paymentDetails.statusById[id] ?? "idle";

export const selectPaymentErrorById = (state: RootState, id: string) =>
  state.paymentDetails.errorById[id] ?? null;

export const selectIsPaymentStale = (state: RootState, id: string) => {
  const fetchedAt = state.paymentDetails.fetchedAtById[id];
  if (!fetchedAt) return true;
  return Date.now() - fetchedAt >= PAYMENT_DETAILS_DURATION_VALIDITY;
};
