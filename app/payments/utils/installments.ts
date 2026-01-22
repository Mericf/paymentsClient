import type { InstallmentDetail } from "@/types/payments";

export const getInstallmentsInHistoryOrder = (plan: InstallmentDetail[]) =>
  [...plan].sort((a, b) => a.due_date - b.due_date);
