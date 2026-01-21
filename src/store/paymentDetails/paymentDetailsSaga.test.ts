import { describe, it, expect, vi, afterEach } from "vitest";
import { testSaga } from "redux-saga-test-plan";
import { fetchPaymentDetailsWorker } from "./paymentDetailsSaga";
import { paymentDetailsActions } from "./paymentDetailsSlice";
import { fetchPaymentDetails } from "@/lib/api/paymentDetailsApi";
import { shouldFetch } from "@/store/helpers/shouldFetch";
import { PAYMENT_DETAILS_DURATION_VALIDITY } from "./constant";
import { selectPaymentDetailsState } from "./selectors";

vi.mock("@/lib/api/paymentDetailsApi", () => ({
  fetchPaymentDetails: vi.fn(),
}));

vi.mock("@/store/helpers/shouldFetch", () => ({
  shouldFetch: vi.fn(),
}));

describe("fetchPaymentDetailsWorker", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("skips fetching when shouldFetch returns false", () => {
    vi.mocked(shouldFetch).mockReturnValue(false);
    const action = paymentDetailsActions.fetchRequested({ id: "p1" });

    testSaga(fetchPaymentDetailsWorker, action)
      .next()
      .select(selectPaymentDetailsState)
      .next({
        entities: {},
        fetchedAtById: {},
      })
      .isDone();

    expect(shouldFetch).toHaveBeenCalledWith({
      force: false,
      hasData: false,
      fetchedAt: undefined,
      durationValidity: PAYMENT_DETAILS_DURATION_VALIDITY,
    });
  });

  it("fetches and dispatches success when shouldFetch returns true", () => {
    vi.mocked(shouldFetch).mockReturnValue(true);
    const action = paymentDetailsActions.fetchRequested({ id: "p1" });
    const payload = {
      id: "p1",
      data: {
        id: "p1",
        state: "in_progress" as const,
        purchase_amount: 120,
        amount_left_to_pay: 30,
        payment_plan: [],
      },
    };
    testSaga(fetchPaymentDetailsWorker, action)
      .next()
      .select(selectPaymentDetailsState)
      .next({
        entities: {},
        fetchedAtById: {},
      })
      .call(fetchPaymentDetails, "p1")
      .next(payload.data)
      .put(paymentDetailsActions.fetchSucceeded(payload));
  });

  it("dispatches error correctly", () => {
    vi.mocked(shouldFetch).mockReturnValue(true);
    const action = paymentDetailsActions.fetchRequested({ id: "p1" });
    testSaga(fetchPaymentDetailsWorker, action)
      .next()
      .select(selectPaymentDetailsState)
      .next({
        entities: {},
        fetchedAtById: {},
      })
      .call(fetchPaymentDetails, "p1")
      .throw(new Error("error"))
      .put(
        paymentDetailsActions.fetchFailed({
          id: "p1",
          error: "Error trying to fetch payment detail by id",
        })
      );
  });
});
