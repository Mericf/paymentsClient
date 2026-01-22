"use client";

import type { PaymentsFilterState } from "@/store/paymentsSort/paymentsSortState";
import { PaymentsSelect, type SelectOption } from "./PaymentsSelect";

type FilterSelectProps = {
  value: PaymentsFilterState;
  onChange: (value: PaymentsFilterState) => void;
};

const filterOptions: Array<SelectOption<PaymentsFilterState>> = [
  { value: "all", label: "Tous les statuts" },
  { value: "late", label: "En retard" },
  { value: "in_progress", label: "En cours" },
  { value: "completed", label: "Terminé" },
];

export function PaymentsFilterSelect({ value, onChange }: FilterSelectProps) {
  return (
    <PaymentsSelect
      id="payments-filter"
      label="Filtre"
      value={value}
      options={filterOptions}
      width={130}
      onChange={onChange}
    />
  );
}
