"use client";

import {
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import type { PaymentListItem } from "@/types/payments";
import {
  formatAmount,
  formatDate,
  getPaymentStateColor,
  paymentStateLabel,
} from "../utils";

type PaymentCardViewProps = {
  payment: PaymentListItem;
  onClick: (paymentId: PaymentListItem["id"]) => void;
  isSelected?: boolean;
};

export function PaymentCardView({
  payment,
  onClick,
  isSelected = false,
}: PaymentCardViewProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        maxWidth: (theme) => theme.customSizes.paymentCardMaxWidth,
        width: "100%",
        mx: "auto",
        borderColor: isSelected ? "primary.main" : undefined,
        boxShadow: isSelected ? 2 : undefined,
      }}
    >
      <CardActionArea onClick={() => onClick(payment.id)}>
        <CardContent>
          <Stack spacing={1}>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="subtitle1" fontWeight={600}>
                {formatAmount(payment.purchase_amount)}
              </Typography>
              <Chip
                size="small"
                label={paymentStateLabel[payment.state] ?? payment.state}
                color={getPaymentStateColor(payment.state)}
              />
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {payment.merchant_display_name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formatDate(payment.created)}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
