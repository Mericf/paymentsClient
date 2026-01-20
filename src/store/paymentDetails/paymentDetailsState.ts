import { PaymentDetails } from "@/types/payments";

type Status = "idle" | "loading" | "success" | "error";

export type PaymentDetailsState = {
  entities: Record<string, PaymentDetails>;
  statusById: Record<string, Status>;
  errorById: Record<string, string | null>;
  fetchedAtById: Record<string, number>;
};

export const initialState: PaymentDetailsState = {
  entities: {},
  statusById: {},
  errorById: {},
  fetchedAtById: {},
};
