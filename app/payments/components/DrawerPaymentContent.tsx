"use client";

import {
  Box,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { InstallmentDetail, PaymentDetails } from "@/types/payments";
import {
  formatAmount,
  getPaymentStateColor,
  paymentStateLabel,
} from "../utils";
import { PaymentPlanList } from "./PaymentPlanList";
import { AppErrorCard } from "../../components/AppErrorCard";

type DrawerPaymentContentProps = {
  selectedPayment?: PaymentDetails;
  merchantName?: string;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  installments: InstallmentDetail[];
  showSkeleton: boolean;
  showContent: boolean;
  onClose: () => void;
};

export function DrawerPaymentContent({
  selectedPayment,
  merchantName,
  isLoading,
  isError,
  errorMessage,
  installments,
  showSkeleton,
  showContent,
  onClose,
}: DrawerPaymentContentProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100%"
      sx={{ opacity: 1, transition: "none" }}
    >
      <Box px={3} py={2} display="flex" alignItems="center" gap={2}>
        <Typography variant="h6" fontWeight={600} flex={1}>
          Détails du paiement
        </Typography>
        <IconButton aria-label="Fermer" onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      <Divider />
      <Box px={3} py={2} flex={1} overflow="auto">
        {showSkeleton ? (
          <Stack alignItems="center" py={6}>
            <CircularProgress />
          </Stack>
        ) : null}

        {showContent ? (
          <Box>
            {isLoading ? (
              <Stack alignItems="center" py={6}>
                <CircularProgress />
              </Stack>
            ) : null}

            {isError ? (
              <Box py={2}>
                <AppErrorCard
                  title="Erreur lors du chargement."
                  message={errorMessage ?? "Veuillez reessayer plus tard."}
                />
              </Box>
            ) : null}

            {selectedPayment ? (
              <Stack spacing={3}>
                <Box
                  display="grid"
                  gridTemplateColumns="repeat(2, minmax(0, 1fr))"
                  gap={2}
                >
                  <Stack spacing={1}>
                    <Typography variant="subtitle2" color="text.secondary">
                      État
                    </Typography>
                    <Chip
                      label={
                        paymentStateLabel[selectedPayment.state] ??
                        selectedPayment.state
                      }
                      color={getPaymentStateColor(selectedPayment.state)}
                      sx={{ width: "fit-content" }}
                    />
                  </Stack>

                  <Stack spacing={1}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Marchand
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ wordBreak: "break-word" }}
                    >
                      {merchantName ?? "—"}
                    </Typography>
                  </Stack>

                  <Stack spacing={1}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Somme totale
                    </Typography>
                    <Typography variant="h6">
                      {formatAmount(selectedPayment.purchase_amount)}
                    </Typography>
                  </Stack>

                  <Stack spacing={1}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Somme due
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                      {formatAmount(selectedPayment.amount_left_to_pay)}
                    </Typography>
                  </Stack>
                </Box>

                <Stack spacing={1}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Plan de paiement
                  </Typography>
                  <PaymentPlanList installments={installments} />
                </Stack>
              </Stack>
            ) : null}
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}
