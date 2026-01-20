import { apiClient } from "@/lib/api/client";
import {
  detailResponseSchema,
  paymentIdSchema,
} from "@/lib/validation/paymentDetails";
import type { PaymentDetails } from "@/types/payments";

export async function fetchPaymentDetails(id: string): Promise<PaymentDetails> {
  const parsedId = paymentIdSchema.parse(id);
  const res = await apiClient.get(`/payment/${parsedId}`);
  return detailResponseSchema.parse(res.data);
}
