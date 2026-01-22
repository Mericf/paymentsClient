import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  paymentsSortActions,
  selectPaymentsFilterState,
  selectPaymentsSortMode,
} from "@/store/paymentsSort";
import type {
  PaymentsFilterState,
  PaymentsSortMode,
} from "@/store/paymentsSort/paymentsSortState";

export function usePaymentsSort() {
  const dispatch = useAppDispatch();
  const sortMode = useAppSelector(selectPaymentsSortMode);
  const filterState = useAppSelector(selectPaymentsFilterState);

  const updateSortMode = useCallback(
    (nextMode: PaymentsSortMode) => {
      dispatch(paymentsSortActions.setSortMode(nextMode));
    },
    [dispatch]
  );

  const updateFilterState = useCallback(
    (nextFilter: PaymentsFilterState) => {
      dispatch(paymentsSortActions.setFilterState(nextFilter));
    },
    [dispatch]
  );

  const resetSort = useCallback(() => {
    dispatch(paymentsSortActions.resetSort());
  }, [dispatch]);

  return {
    sortMode,
    filterState,
    updateSortMode,
    updateFilterState,
    resetSort,
  };
}
