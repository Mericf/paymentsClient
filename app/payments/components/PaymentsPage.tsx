"use client";

import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useAppSelector } from "@/store/hooks";
import { selectSortedFilteredPayments } from "@/store/paymentsSort";
import { AppErrorCard } from "../../components/AppErrorCard";
import { PaymentsBoundary } from "./PaymentsBoundary";
import { PaymentsList } from "./PaymentsList";
import { PaymentsPageView } from "./PaymentsPageView";
import { usePaymentsList } from "../hooks/usePaymentsList";
import { usePaymentsSort } from "../hooks/usePaymentsSort";
import { usePaymentsUI } from "../hooks/usePaymentsUI";

export function PaymentsPage() {
  const {
    paymentsStatus,
    paymentsError,
    totalAmountLeftToPay,
    fetchedAt,
    refresh,
  } = usePaymentsList();
  const { appLoading } = usePaymentsUI();
  const payments = useAppSelector(selectSortedFilteredPayments);
  const {
    sortMode,
    filterState,
    updateSortMode,
    updateFilterState,
    resetSort,
  } = usePaymentsSort();

  const lastUpdatedLabel = fetchedAt
    ? format(new Date(fetchedAt), "HH:mm", { locale: fr })
    : "--:--";

  const isLoading =
    appLoading || paymentsStatus === "loading" || paymentsStatus === "idle";
  const isError = paymentsStatus === "error";
  const isEmpty = payments.length === 0;

  return (
    <PaymentsBoundary
      isLoading={isLoading}
      isError={isError}
      errorMessage={paymentsError}
      isEmpty={isEmpty}
      emptyFallback={<AppErrorCard title="Aucun paiement trouvé." />}
      render={(listContent) => (
        <PaymentsPageView
          totalAmountLeftToPay={totalAmountLeftToPay}
          sortMode={sortMode}
          filterState={filterState}
          onSortModeChange={updateSortMode}
          onFilterChange={updateFilterState}
          onResetSort={resetSort}
          listContent={listContent}
          lastUpdatedLabel={lastUpdatedLabel}
          onRefresh={refresh}
        />
      )}
    >
      <PaymentsList payments={payments} />
    </PaymentsBoundary>
  );
}
