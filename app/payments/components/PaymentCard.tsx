"use client";

import type { PaymentListItem } from "@/types/payments";
import { useAppSelector } from "@/store/hooks";
import { selectPaymentById } from "@/store/paymentsList";
import { usePaymentsUI } from "../hooks/usePaymentsUI";
import { PaymentCardView } from "./PaymentCardView";
import { AppErrorCard } from "../../components/AppErrorCard";

type PaymentCardProps = {
  paymentId: PaymentListItem["id"];
};

export function PaymentCard({ paymentId }: PaymentCardProps) {
  const payment = useAppSelector((state) =>
    selectPaymentById(state, paymentId)
  );
  const { onPaymentClick, selectedId } = usePaymentsUI();
  const isSelected = selectedId === paymentId;

  if (!payment) {
    return <AppErrorCard title="Erreur" message="Paiement introuvable." />;
  }

  return (
    <PaymentCardView
      payment={payment}
      onClick={onPaymentClick}
      isSelected={isSelected}
    />
  );
}
