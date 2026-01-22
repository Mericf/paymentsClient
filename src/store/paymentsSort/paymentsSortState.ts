import type { PaymentState } from "@/types/payments";

export type PaymentsSortMode = "priority" | "amount_asc" | "amount_desc";

export type PaymentsFilterState = "all" | PaymentState;

export type PaymentsSortState = {
  sortMode: PaymentsSortMode;
  filterState: PaymentsFilterState;
  availableAmounts: number[];
  availableMerchants: string[];
  availableDates: number[];
  availableStates: PaymentState[];
};

export const initialPaymentsSortState: PaymentsSortState = {
  sortMode: "priority",
  filterState: "all",
  availableAmounts: [],
  availableMerchants: [],
  availableDates: [],
  availableStates: [],
};
