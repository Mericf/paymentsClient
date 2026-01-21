import { describe, it, expect, vi, afterEach } from "vitest";
import {
  paymentDetailsActions,
  paymentDetailsReducer,
} from "./paymentDetailsSlice";
import type { PaymentDetailsState } from "./paymentDetailsState";
import { initialState } from "./paymentDetailsState";

const createPaymentItem = (id = "p1") => ({
  id,
  state: "in_progress" as const,
  purchase_amount: 120,
  amount_left_to_pay: 30,
  payment_plan: [
    {
      id: "i1",
      purchase_amount: 120,
      due_date: 1700000000,
      date_paid: null,
      state: "pending" as const,
      customer_can_postpone_until: null,
    },
  ],
});

describe("paymentDetailsSlice", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sets status to loading when no cached data on fetchRequested", () => {
    const nextState = paymentDetailsReducer(
      initialState,
      paymentDetailsActions.fetchRequested({ id: "p1" })
    );
    expect(nextState.statusById["p1"]).toBe("loading");
    expect(nextState.errorById["p1"]).toBeNull();
  });

  it("keeps status success when cached data exists on fetchRequested", () => {
    const stateWithCache: PaymentDetailsState = {
      ...initialState,
      entities: { p1: createPaymentItem("p1") },
      statusById: { p1: "success", p2: "error" } as const,
      errorById: { p1: "boom", p2: "error" },
    };
    const nextState = paymentDetailsReducer(
      stateWithCache,
      paymentDetailsActions.fetchRequested({ id: "p1" })
    );
    expect(nextState.statusById["p1"]).toBe("success");
    expect(nextState.errorById["p1"]).toBeNull();
    expect(nextState.statusById["p2"]).toBe("error");
    expect(nextState.errorById["p2"]).toBe("error");
  });

  it("stores details and fetchedAt on fetchSucceeded", () => {
    const nowTimestamp = 1234;
    vi.spyOn(Date, "now").mockReturnValue(nowTimestamp);
    const paymentDetails = createPaymentItem("p1");

    const nextState = paymentDetailsReducer(
      initialState,
      paymentDetailsActions.fetchSucceeded({ id: "p1", data: paymentDetails })
    );

    expect(nextState.entities["p1"]).toEqual(paymentDetails);
    expect(nextState.statusById["p1"]).toBe("success");
    expect(nextState.fetchedAtById["p1"]).toBe(nowTimestamp);
  });

  it("stores error on fetchFailed", () => {
    const nextState = paymentDetailsReducer(
      initialState,
      paymentDetailsActions.fetchFailed({ id: "p1", error: "error" })
    );
    expect(nextState.statusById["p1"]).toBe("error");
    expect(nextState.errorById["p1"]).toBe("error");
  });
});
