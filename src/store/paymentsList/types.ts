import type { PaymentsResponse } from "@/types/payments";

export type PaymentsFetchRequestedPayload = { force?: boolean } | undefined;

export type PaymentsFetchSucceededPayload = PaymentsResponse;

export type PaymentsFetchFailedPayload = string;
