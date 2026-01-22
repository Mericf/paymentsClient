"use client";

import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  paymentsActions,
  selectPayments,
  selectPaymentsError,
  selectPaymentsStatus,
  selectTotalAmountLeftToPay,
} from "@/store/paymentsList";

export function usePaymentsList() {
  const dispatch = useAppDispatch();

  const paymentsStatus = useAppSelector(selectPaymentsStatus);
  const payments = useAppSelector(selectPayments);
  const paymentsError = useAppSelector(selectPaymentsError);
  const totalAmountLeftToPay = useAppSelector(selectTotalAmountLeftToPay);
  const fetchedAt = useAppSelector((state) => state.payments.fetchedAt);

  useEffect(() => {
    dispatch(paymentsActions.fetchRequested());
    dispatch(paymentsActions.autoRefetchStarted());
    return () => {
      dispatch(paymentsActions.autoRefetchStopped());
    };
  }, [dispatch]);

  const refresh = useCallback(() => {
    dispatch(paymentsActions.fetchRequested({ force: true }));
  }, [dispatch]);

  return {
    paymentsStatus,
    payments,
    paymentsError,
    totalAmountLeftToPay,
    fetchedAt,
    refresh,
  };
}
