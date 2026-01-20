export type UnixTimestampSeconds = number;
export type IsoDateString = string;

export type PaymentState = "in_progress" | "late" | "completed";
export type InstallmentState = "paid" | "pending" | "late";

export interface PaymentDetail {
  id: string;
  state: PaymentState;
  purchase_amount: number;
  amount_left_to_pay: number;
  payment_plan: InstallmentDetail[];
}

export interface InstallmentDetail {
  id: string;
  purchase_amount: number;
  due_date: UnixTimestampSeconds;
  date_paid: UnixTimestampSeconds | null;
  state: InstallmentState;
  customer_can_postpone_until: IsoDateString | null;
}

export interface ListResponse {
  total_amount_left_to_pay: number;
  payments: PaymentListItem[];
}

export interface PaymentListItem {
  id: string;
  created: UnixTimestampSeconds;
  state: PaymentState;
  purchase_amount: number;
  merchant_display_name: string;
}

export type PaymentsResponse = ListResponse;
export type PaymentDetails = PaymentDetail;
