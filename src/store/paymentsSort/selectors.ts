import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import { selectPayments } from "@/store/paymentsList";
import type { PaymentListItem, PaymentState } from "@/types/payments";

export const selectPaymentsSortState = (state: RootState) => state.paymentsSort;
export const selectPaymentsSortMode = (state: RootState) =>
  state.paymentsSort.sortMode;
export const selectPaymentsFilterState = (state: RootState) =>
  state.paymentsSort.filterState;
export const selectAvailableAmounts = (state: RootState) =>
  state.paymentsSort.availableAmounts;
export const selectAvailableMerchants = (state: RootState) =>
  state.paymentsSort.availableMerchants;
export const selectAvailableDates = (state: RootState) =>
  state.paymentsSort.availableDates;
export const selectAvailableStates = (state: RootState) =>
  state.paymentsSort.availableStates;

const paymentPriorityRank: Record<PaymentState, number> = {
  late: 0,
  in_progress: 1,
  completed: 2,
};

const compareNumber = (a: number, b: number) => a - b;

const sortPayments = (
  payments: PaymentListItem[],
  sortMode: RootState["paymentsSort"]["sortMode"]
) => {
  const indexed = payments.map((payment, index) => ({ payment, index }));

  indexed.sort((a, b) => {
    if (sortMode === "amount_asc") {
      const diff = compareNumber(
        a.payment.purchase_amount,
        b.payment.purchase_amount
      );
      return diff !== 0 ? diff : a.index - b.index;
    }

    if (sortMode === "amount_desc") {
      const diff = compareNumber(
        b.payment.purchase_amount,
        a.payment.purchase_amount
      );
      return diff !== 0 ? diff : a.index - b.index;
    }

    const rank =
      paymentPriorityRank[a.payment.state] -
      paymentPriorityRank[b.payment.state];
    return rank !== 0 ? rank : a.index - b.index;
  });

  return indexed.map((item) => item.payment);
};

export const selectSortedFilteredPayments = createSelector(
  [selectPayments, selectPaymentsSortMode, selectPaymentsFilterState],
  (payments, sortMode, filterState) => {
    const filtered =
      filterState === "all"
        ? payments
        : payments.filter((payment) => payment.state === filterState);

    return sortPayments(filtered, sortMode);
  }
);
