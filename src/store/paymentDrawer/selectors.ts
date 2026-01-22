import type { RootState } from "@/store/store";

export const selectPaymentDrawerOpen = (state: RootState) =>
  state.paymentDrawer.isOpen;
export const selectPaymentDrawerSelectedId = (state: RootState) =>
  state.paymentDrawer.selectedId;
