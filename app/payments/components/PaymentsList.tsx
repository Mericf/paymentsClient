"use client";

import { Stack } from "@mui/material";
import type { PaymentListItem } from "@/types/payments";
import { PaymentCard } from "./PaymentCard";

type PaymentsListProps = {
  payments: PaymentListItem[];
};

export function PaymentsList({ payments }: PaymentsListProps) {
  return (
    <Stack spacing={3} alignItems="center">
      {payments.map((payment) => (
        <PaymentCard key={payment.id} paymentId={payment.id} />
      ))}
    </Stack>
  );
}
