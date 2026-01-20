"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  paymentsActions,
  selectPayments,
  selectPaymentsError,
  selectPaymentsStatus,
  selectTotalAmountLeftToPay,
} from "@/store/paymentsList";
import {
  paymentDetailsActions,
  selectIsPaymentStale,
  selectPaymentById,
  selectPaymentErrorById,
  selectPaymentStatusById,
} from "@/store/paymentDetails";

export default function PaymentsPage() {
  const dispatch = useAppDispatch();
  const paymentsStatus = useAppSelector(selectPaymentsStatus);
  const payments = useAppSelector(selectPayments);
  const paymentsError = useAppSelector(selectPaymentsError);
  const totalAmountLeftToPay = useAppSelector(selectTotalAmountLeftToPay);

  const [selectedId, setSelectedId] = useState<string | null>(null);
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

  useEffect(() => {
    dispatch(paymentsActions.fetchRequested());
    dispatch(paymentsActions.autoRefetchStarted());
    return () => {
      dispatch(paymentsActions.autoRefetchStopped());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!selectedId || !selectedPayment || !isSelectedStale) return;
    dispatch(
      paymentDetailsActions.fetchRequested({ id: selectedId, force: true })
    );
  }, [dispatch, selectedId, selectedPayment, isSelectedStale]);

  if (paymentsStatus === "loading") return <div>Loading...</div>;
  if (paymentsStatus === "error") {
    return <div>Error: {paymentsError ?? "error"}</div>;
  }
  if (payments.length === 0) return <div>No data</div>;

  return (
    <div style={{ padding: 16 }}>
      <h1>Payments</h1>
      {totalAmountLeftToPay !== null && (
        <p>Total à payer : {totalAmountLeftToPay}</p>
      )}

      <ul>
        {payments.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => {
                setSelectedId(p.id);
                dispatch(paymentDetailsActions.fetchRequested({ id: p.id }));
              }}
            >
              {p.purchase_amount} —{p.state} —{p.created} —
              {p.merchant_display_name} —{p.id}
            </button>
          </li>
        ))}
      </ul>

      {selectedId && (
        <>
          <h2>Selected payment details</h2>
          {selectedPaymentStatus === "loading" && <div>Loading...</div>}
          {selectedPaymentStatus === "error" && (
            <div>Error: {selectedPaymentError ?? "error"}</div>
          )}
          {selectedPayment && isSelectedStale && <div>Refetch en cours</div>}
          <pre>{JSON.stringify(selectedPayment, null, 2)}</pre>
        </>
      )}
    </div>
  );
}
