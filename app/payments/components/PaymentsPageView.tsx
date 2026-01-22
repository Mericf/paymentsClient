"use client";

import type { ReactNode } from "react";
import { Box, Container } from "@mui/material";
import type {
  PaymentsFilterState,
  PaymentsSortMode,
} from "@/store/paymentsSort/paymentsSortState";
import { PaymentsHeader } from "./PaymentsHeader";
import { PaymentsSortControls } from "./PaymentsSortControls";
import { PaymentsLastUpdated } from "./PaymentsLastUpdated";
import { PAYMENTS_MIN_HEIGHT } from "../styles";

type PaymentsPageViewProps = {
  totalAmountLeftToPay: number | null;
  sortMode: PaymentsSortMode;
  filterState: PaymentsFilterState;
  onSortModeChange: (nextMode: PaymentsSortMode) => void;
  onFilterChange: (nextFilter: PaymentsFilterState) => void;
  onResetSort: () => void;
  listContent: ReactNode;
  lastUpdatedLabel: string;
  onRefresh: () => void;
};

export function PaymentsPageView({
  totalAmountLeftToPay,
  sortMode,
  filterState,
  onSortModeChange,
  onFilterChange,
  onResetSort,
  listContent,
  lastUpdatedLabel,
  onRefresh,
}: PaymentsPageViewProps) {
  return (
    <Box minHeight={PAYMENTS_MIN_HEIGHT} py={6}>
      <Container maxWidth="lg">
        <PaymentsHeader totalAmountLeftToPay={totalAmountLeftToPay} />
        <PaymentsSortControls
          sortMode={sortMode}
          filterState={filterState}
          onSortModeChange={onSortModeChange}
          onFilterChange={onFilterChange}
          onResetSort={onResetSort}
        />
        {listContent}
        <PaymentsLastUpdated
          lastUpdatedLabel={lastUpdatedLabel}
          onRefresh={onRefresh}
        />
      </Container>
    </Box>
  );
}
