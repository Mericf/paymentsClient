import type { PaymentListItem } from "@/types/payments";

export type PaymentDrawerState = {
  isOpen: boolean;
  selectedId: PaymentListItem["id"] | null;
};

export const initialPaymentDrawerState: PaymentDrawerState = {
  isOpen: false,
  selectedId: null,
};
