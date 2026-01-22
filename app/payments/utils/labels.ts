import type { InstallmentState, PaymentState } from "@/types/payments";

export const paymentStateLabel: Record<PaymentState, string> = {
  in_progress: "En cours",
  late: "En retard",
  completed: "Terminé",
};

export const installmentStateLabel: Record<InstallmentState, string> = {
  paid: "Payé",
  pending: "À venir",
  late: "En retard",
};
