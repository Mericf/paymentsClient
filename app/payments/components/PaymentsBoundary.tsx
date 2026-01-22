"use client";

import type { ReactNode } from "react";
import { PaymentsError } from "./PaymentsError";
import { PaymentsSkeleton } from "./PaymentsSkeleton";

type PaymentsBoundaryProps = {
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string | null;
  isEmpty: boolean;
  emptyFallback: ReactNode;
  render: (content: ReactNode) => ReactNode;
  children: ReactNode;
};

export function PaymentsBoundary({
  isLoading,
  isError,
  errorMessage,
  isEmpty,
  emptyFallback,
  render,
  children,
}: PaymentsBoundaryProps) {
  if (isLoading) {
    return <PaymentsSkeleton />;
  }

  if (isError) {
    return <PaymentsError message={errorMessage} />;
  }

  const content = isEmpty ? emptyFallback : children;

  return <>{render(content)}</>;
}
