import type { PaymentDetails } from "@/types/payments";

export type PaymentDetailsFetchRequestedPayload = {
  id: string;
  force?: boolean;
};

export type PaymentDetailsFetchSucceededPayload = {
  id: string;
  data: PaymentDetails;
};

export type PaymentDetailsFetchFailedPayload = {
  id: string;
  error: string;
};
