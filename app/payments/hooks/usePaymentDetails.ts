"use client";

import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  paymentDetailsActions,
  selectIsPaymentStale,
  selectPaymentById,
  selectPaymentErrorById,
  selectPaymentStatusById,
} from "@/store/paymentDetails";
import { getInstallmentsInHistoryOrder } from "../utils";

export function usePaymentDetails(selectedId?: string | null) {
  const dispatch = useAppDispatch();

  const selectedPayment = useAppSelector((state) =>
    selectedId ? selectPaymentById(state, selectedId) : undefined
  );
  const selectedPaymentStatus = useAppSelector((state) =>
    selectedId ? selectPaymentStatusById(state, selectedId) : "idle"
  );
  const selectedPaymentError = useAppSelector((state) =>
    selectedId ? selectPaymentErrorById(state, selectedId) : null
  );
  const isSelectedStale = useAppSelector((state) =>
    selectedId ? selectIsPaymentStale(state, selectedId) : false
  );

  const installments = useMemo(
    () =>
      selectedPayment?.payment_plan
        ? getInstallmentsInHistoryOrder(selectedPayment.payment_plan)
        : [],
    [selectedPayment]
  );

  useEffect(() => {
    if (!selectedId) return;
    if (!selectedPayment || isSelectedStale) {
      dispatch(
        paymentDetailsActions.fetchRequested({
          id: selectedId,
          force: true,
        })
      );
    }
  }, [dispatch, isSelectedStale, selectedId, selectedPayment]);

  return {
    selectedPayment,
    selectedPaymentStatus,
    selectedPaymentError,
    installments,
  };
}
