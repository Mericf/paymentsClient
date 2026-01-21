import { describe, it, expect, vi, afterEach } from "vitest";
import { paymentsActions, paymentsReducer } from "./paymentsSlice";
import { initialPaymentsState, paymentsAdapter } from "./paymentsState";

const createPaymentItem = (id = "p1") => ({
  id,
  created: 1700000000,
  state: "in_progress" as const,
  merchant_display_name: "Shop",
  purchase_amount: 120,
});

const samplePayment = createPaymentItem("p1");

const createStateWithPayments = () =>
  paymentsAdapter.setAll(initialPaymentsState, [
    createPaymentItem("p1"),
    {
      ...createPaymentItem("p2"),
      state: "completed" as const,
      merchant_display_name: "Store",
    },
  ]);

describe("paymentsSlice", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sets status to loading and clears error on first fetch", () => {
    const nextState = paymentsReducer(
      initialPaymentsState,
      paymentsActions.fetchRequested()
    );
    expect(nextState.status).toBe("loading");
    expect(nextState.error).toBeNull();
  });

  it("keeps status success when data exists on fetchRequested", () => {
    const stateWithData = createStateWithPayments();
    const nextState = paymentsReducer(
      stateWithData,
      paymentsActions.fetchRequested()
    );
    expect(nextState.status).toBe("success");
  });

  it("stores payments and updates fetchedAt on fetchSucceeded", () => {
    const nowTimestamp = 1234567890;
    vi.spyOn(Date, "now").mockReturnValue(nowTimestamp);

    const payload = {
      total_amount_left_to_pay: 50,
      payments: [samplePayment],
    };

    const nextState = paymentsReducer(
      initialPaymentsState,
      paymentsActions.fetchSucceeded(payload)
    );

    expect(nextState.status).toBe("success");
    expect(nextState.fetchedAt).toBe(nowTimestamp);
    expect(nextState.totalAmountLeftToPay).toBe(50);
    expect(nextState.ids).toEqual(["p1"]);
  });

  it("stores error on fetchFailed", () => {
    const nextState = paymentsReducer(
      initialPaymentsState,
      paymentsActions.fetchFailed("error")
    );
    expect(nextState.status).toBe("error");
    expect(nextState.error).toBe("error");
  });
});
