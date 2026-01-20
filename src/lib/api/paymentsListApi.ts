import { apiClient } from "@/lib/api/client";
import { listResponseSchema } from "@/lib/validation/paymentsList";
import type { PaymentsResponse } from "@/types/payments";

export async function fetchPayments(): Promise<PaymentsResponse> {
  const res = await apiClient.get("/payments");
  return listResponseSchema.parse(res.data);
}
