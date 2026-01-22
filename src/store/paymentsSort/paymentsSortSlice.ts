import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialPaymentsSortState } from "./paymentsSortState";
import type {
  PaymentsFilterState,
  PaymentsSortMode,
} from "./paymentsSortState";
import { paymentsActions } from "@/store/paymentsList";
import type { PaymentState } from "@/types/payments";

export const paymentsSortSlice = createSlice({
  name: "paymentsSort",
  initialState: initialPaymentsSortState,
  reducers: {
    setSortMode(state, action: PayloadAction<PaymentsSortMode>) {
      state.sortMode = action.payload;
    },
    setFilterState(state, action: PayloadAction<PaymentsFilterState>) {
      state.filterState = action.payload;
    },
    resetSort(state) {
      state.sortMode = "priority";
      state.filterState = "all";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(paymentsActions.fetchSucceeded, (state, action) => {
      const amounts = new Set<number>();
      const merchants = new Set<string>();
      const dates = new Set<number>();
      const statuses = new Set<PaymentState>();

      action.payload.payments.forEach((payment) => {
        amounts.add(payment.purchase_amount);
        merchants.add(payment.merchant_display_name);
        dates.add(payment.created);
        statuses.add(payment.state);
      });

      state.availableAmounts = Array.from(amounts);
      state.availableMerchants = Array.from(merchants).sort((a, b) =>
        a.localeCompare(b)
      );
      state.availableDates = Array.from(dates).sort((a, b) => a - b);
      state.availableStates = Array.from(statuses);
    });
  },
});

export const paymentsSortActions = paymentsSortSlice.actions;
export const paymentsSortReducer = paymentsSortSlice.reducer;
