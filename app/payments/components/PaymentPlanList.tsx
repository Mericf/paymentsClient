"use client";

import {
  Box,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import type { InstallmentDetail } from "@/types/payments";
import {
  formatAmount,
  formatDate,
  formatIsoDate,
  getInstallmentStateColor,
  installmentStateLabel,
} from "../utils";

type PaymentPlanListProps = {
  installments: InstallmentDetail[];
};

export function PaymentPlanList({ installments }: PaymentPlanListProps) {
  return (
    <List disablePadding>
      {installments.map((installment) => (
        <Box key={installment.id}>
          <ListItem alignItems="flex-start" disableGutters>
            <ListItemText
              primary={
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  width="100%"
                  flexWrap="nowrap"
                >
                  <Typography variant="body1" fontWeight={600}>
                    {formatAmount(installment.purchase_amount)}
                  </Typography>
                  <Chip
                    size="small"
                    label={
                      installmentStateLabel[installment.state] ??
                      installment.state
                    }
                    color={getInstallmentStateColor(installment.state)}
                  />
                </Stack>
              }
              secondary={
                <Box component="div">
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ mt: 0.5 }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      component="div"
                      fontWeight={500}
                    >
                      Échéance : {formatDate(installment.due_date)}
                    </Typography>
                    {installment.customer_can_postpone_until ? (
                      <Tooltip
                        arrow
                        title={`Report possible jusqu'au : ${formatIsoDate(
                          installment.customer_can_postpone_until
                        )}`}
                      >
                        <Button
                          size="small"
                          variant="contained"
                          sx={{
                            textTransform: "none",
                            fontSize: "0.75rem",
                            lineHeight: 1.2,
                            minHeight: 24,
                            minWidth: 0,
                            px: 1,
                            py: 0.5,
                            borderRadius: 2,
                          }}
                        >
                          Reporter
                        </Button>
                      </Tooltip>
                    ) : null}
                  </Stack>
                  {installment.date_paid ? (
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.5}
                      color="text.secondary"
                    >
                      <Box
                        component="span"
                        aria-hidden="true"
                        sx={{ display: "inline-flex" }}
                      >
                        <CheckCircleIcon fontSize="small" />
                      </Box>
                      <Typography variant="body2" component="div">
                        Payé le : {formatDate(installment.date_paid)}
                      </Typography>
                    </Stack>
                  ) : null}
                </Box>
              }
              secondaryTypographyProps={{ component: "div" }}
            />
          </ListItem>
          <Divider />
        </Box>
      ))}
    </List>
  );
}
