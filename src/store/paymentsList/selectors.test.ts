import { describe, it, expect } from "vitest";
import type { RootState } from "@/store/store";
import type { PaymentListItem } from "@/types/payments";
import {
  selectPayments,
  selectPaymentsStatus,
  selectPaymentsError,
  selectTotalAmountLeftToPay,
  selectPaymentsCount,
} from "./selectors";
import { initialPaymentsState, paymentsAdapter } from "./paymentsState";

const samplePayment = {
  id: "p1",
  created: 1700000000,
  state: "in_progress" as const,
  merchant_display_name: "Shop",
  purchase_amount: 120,
};

describe("payments selectors", () => {
  it("selects payments list and count", () => {
    const paymentsState = paymentsAdapter.addOne(
      initialPaymentsState,
      samplePayment
    );
    const state: RootState = {
      payments: paymentsState,
      paymentDetails: {
        entities: {},
        statusById: {},
        errorById: {},
        fetchedAtById: {},
      },
    };

    expect(selectPayments(state)).toEqual([samplePayment]);
    expect(selectPaymentsCount(state)).toBe(1);
  });

  it("selects status, error and total amount", () => {
    const state: RootState = {
      payments: {
        ...initialPaymentsState,
        status: "error",
        error: "boom",
        totalAmountLeftToPay: 42,
      },
      paymentDetails: {
        entities: {},
        statusById: {},
        errorById: {},
        fetchedAtById: {},
      },
    };

    expect(selectPaymentsStatus(state)).toBe("error");
    expect(selectPaymentsError(state)).toBe("boom");
    expect(selectTotalAmountLeftToPay(state)).toBe(42);
  });
  it("selects list data and metadata", () => {
    const payments: PaymentListItem[] = [
      {
        id: "p1",
        created: 1,
        state: "in_progress",
        merchant_display_name: "Shop",
        purchase_amount: 50,
      },
      {
        id: "p2",
        created: 2,
        state: "completed",
        merchant_display_name: "Store",
        purchase_amount: 75,
      },
    ];

    const paymentsState = paymentsAdapter.setAll(
      {
        ...initialPaymentsState,
        status: "success" as const,
        error: null,
        totalAmountLeftToPay: 125,
      },
      payments
    );

    const state: RootState = {
      payments: paymentsState,
      paymentDetails: {
        entities: {},
        statusById: {},
        errorById: {},
        fetchedAtById: {},
      },
    };

    expect(selectPayments(state)).toEqual(payments);
    expect(selectPaymentsStatus(state)).toBe("success");
    expect(selectPaymentsError(state)).toBeNull();
    expect(selectTotalAmountLeftToPay(state)).toBe(125);
    expect(selectPaymentsCount(state)).toBe(2);
  });
});
