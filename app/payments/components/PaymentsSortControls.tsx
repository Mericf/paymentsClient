"use client";

import { Stack } from "@mui/material";
import type {
  PaymentsFilterState,
  PaymentsSortMode,
} from "@/store/paymentsSort/paymentsSortState";
import { PaymentsFilterSelect } from "./PaymentsFilterSelect";
import { PaymentsResetSortButton } from "./PaymentsResetSortButton";
import { PaymentsSortSelect } from "./PaymentsSortSelect";

type PaymentsSortControlsProps = {
  sortMode: PaymentsSortMode;
  filterState: PaymentsFilterState;
  onSortModeChange: (nextMode: PaymentsSortMode) => void;
  onFilterChange: (nextFilter: PaymentsFilterState) => void;
  onResetSort: () => void;
};

export function PaymentsSortControls({
  sortMode,
  filterState,
  onSortModeChange,
  onFilterChange,
  onResetSort,
}: PaymentsSortControlsProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      alignItems="center"
      justifyContent="center"
      mb={3}
    >
      <PaymentsSortSelect value={sortMode} onChange={onSortModeChange} />
      <PaymentsFilterSelect value={filterState} onChange={onFilterChange} />
      <PaymentsResetSortButton onReset={onResetSort} />
    </Stack>
  );
}
