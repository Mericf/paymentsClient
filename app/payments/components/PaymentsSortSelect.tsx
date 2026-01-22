"use client";

import type { PaymentsSortMode } from "@/store/paymentsSort/paymentsSortState";
import { PaymentsSelect, type SelectOption } from "./PaymentsSelect";

type SortSelectProps = {
  value: PaymentsSortMode;
  onChange: (value: PaymentsSortMode) => void;
};

const sortOptions: Array<SelectOption<PaymentsSortMode>> = [
  {
    value: "priority",
    label: "Priorité",
  },
  { value: "amount_desc", label: "Montant décroissant" },
  { value: "amount_asc", label: "Montant croissant" },
];

export function PaymentsSortSelect({ value, onChange }: SortSelectProps) {
  return (
    <PaymentsSelect
      id="payments-sort"
      label="Tri"
      value={value}
      options={sortOptions}
      width={140}
      onChange={onChange}
    />
  );
}
