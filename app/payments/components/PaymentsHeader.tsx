"use client";

import { Stack, Typography } from "@mui/material";
import { formatAmount } from "../utils";

type PaymentsHeaderProps = {
  totalAmountLeftToPay: number | null;
};

export function PaymentsHeader({ totalAmountLeftToPay }: PaymentsHeaderProps) {
  return (
    <Stack spacing={1} mb={4} alignItems="center" textAlign="center">
      <Typography variant="h4" fontWeight={700} color="text.primary">
        Paiements
      </Typography>
      {totalAmountLeftToPay !== null ? (
        <Typography variant="body1" color="text.secondary">
          Total restant à payer :{" "}
          <Typography component="span" fontWeight={700} color="text.primary">
            {formatAmount(totalAmountLeftToPay)}
          </Typography>
        </Typography>
      ) : null}
    </Stack>
  );
}
