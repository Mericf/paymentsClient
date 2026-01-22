"use client";

import { Box, CircularProgress } from "@mui/material";
import { PAYMENTS_MIN_HEIGHT, PAYMENTS_SURFACE_BG } from "../styles";

export function PaymentsSkeleton() {
  return (
    <Box
      bgcolor={PAYMENTS_SURFACE_BG}
      minHeight={PAYMENTS_MIN_HEIGHT}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <CircularProgress />
    </Box>
  );
}
