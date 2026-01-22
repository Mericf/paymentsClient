import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialPaymentDrawerState } from "./paymentDrawerState";
import type { PaymentListItem } from "@/types/payments";

export const paymentDrawerSlice = createSlice({
  name: "paymentDrawer",
  initialState: initialPaymentDrawerState,
  reducers: {
    openDrawer(state, action: PayloadAction<PaymentListItem["id"]>) {
      state.isOpen = true;
      state.selectedId = action.payload;
    },
    closeDrawer(state) {
      state.isOpen = false;
      state.selectedId = null;
    },
  },
});

export const paymentDrawerActions = paymentDrawerSlice.actions;
export const paymentDrawerReducer = paymentDrawerSlice.reducer;
