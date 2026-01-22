import type { InstallmentState, PaymentState } from "@/types/payments";

export const getPaymentStateColor = (state: PaymentState) =>
  state === "completed" ? "success" : state === "late" ? "error" : "warning";

export const getInstallmentStateColor = (state: InstallmentState) =>
  state === "paid" ? "success" : state === "late" ? "error" : "warning";
