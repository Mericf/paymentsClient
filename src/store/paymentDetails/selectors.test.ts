import { describe, it, expect, vi, afterEach } from "vitest";
import {
  selectPaymentById,
  selectPaymentStatusById,
  selectPaymentErrorById,
  selectIsPaymentStale,
} from "./selectors";
import type { RootState } from "@/store/store";
import { initialState } from "./paymentDetailsState";
import { PAYMENT_DETAILS_DURATION_VALIDITY } from "./constant";

const sampleDetails = {
  id: "p1",
  state: "in_progress" as const,
  purchase_amount: 120,
  amount_left_to_pay: 30,
  payment_plan: [],
};

describe("payment details selectors", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("selects entity and status/error fallbacks", () => {
    const state: RootState = {
      paymentDetails: {
        ...initialState,
        entities: { p1: sampleDetails },
      },
      payments: {
        ids: [],
        entities: {},
        totalAmountLeftToPay: null,
        status: "idle",
        error: null,
        fetchedAt: null,
      },
    };

    expect(selectPaymentById(state, "p1")).toEqual(sampleDetails);
    expect(selectPaymentStatusById(state, "id")).toBe("idle");
    expect(selectPaymentErrorById(state, "id")).toBeNull();
  });

  it("marks payment stale when fetchedAt is missing", () => {
    const state: RootState = {
      paymentDetails: initialState,
      payments: {
        ids: [],
        entities: {},
        totalAmountLeftToPay: null,
        status: "idle",
        error: null,
        fetchedAt: null,
      },
    };
    expect(selectIsPaymentStale(state, "p1")).toBe(true);
  });

  it("marks payment stale based on duration", () => {
    const now = 10_000;
    vi.spyOn(Date, "now").mockReturnValue(now);
    const state: RootState = {
      paymentDetails: {
        ...initialState,
        fetchedAtById: { p1: now - PAYMENT_DETAILS_DURATION_VALIDITY - 1 },
      },
      payments: {
        ids: [],
        entities: {},
        totalAmountLeftToPay: null,
        status: "idle",
        error: null,
        fetchedAt: null,
      },
    };

    expect(selectIsPaymentStale(state, "p1")).toBe(true);
  });

  it("marks payment valid when within validity window", () => {
    const now = 10_000;
    vi.spyOn(Date, "now").mockReturnValue(now);
    const state: RootState = {
      paymentDetails: {
        ...initialState,
        fetchedAtById: { p1: now - 1000 },
      },
      payments: {
        ids: [],
        entities: {},
        totalAmountLeftToPay: null,
        status: "idle",
        error: null,
        fetchedAt: null,
      },
    };

    expect(selectIsPaymentStale(state, "p1")).toBe(false);
  });
});
