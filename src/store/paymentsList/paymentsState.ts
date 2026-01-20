import { createEntityAdapter, type EntityState } from "@reduxjs/toolkit";
import type { PaymentListItem } from "@/types/payments";

export type PaymentsState = EntityState<PaymentListItem, string> & {
  totalAmountLeftToPay: number | null;
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
  fetchedAt: number | null;
};

export const paymentsAdapter = createEntityAdapter<PaymentListItem, string>({
  selectId: (payment) => payment.id,
});

export const initialPaymentsState: PaymentsState =
  paymentsAdapter.getInitialState({
    ids: [],
    entities: {},
    totalAmountLeftToPay: null,
    status: "idle",
    error: null,
    fetchedAt: null,
  });
