import { describe, it, expect, vi, afterEach } from "vitest";
import { testSaga } from "redux-saga-test-plan";
import { fetchPaymentsWorker } from "./paymentsSaga";
import { paymentsActions } from "./paymentsSlice";
import { fetchPayments } from "@/lib/api/paymentsListApi";
import { shouldFetch } from "@/store/helpers/shouldFetch";
import { PAYMENTS_DURATION_VALIDITY } from "./constant";
import { selectPaymentsState } from "./selectors";

vi.mock("@/lib/api/paymentsListApi", () => ({
  fetchPayments: vi.fn(),
}));

vi.mock("@/store/helpers/shouldFetch", () => ({
  shouldFetch: vi.fn(),
}));

describe("fetchPaymentsWorker", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("skips fetching when shouldFetch returns false", () => {
    vi.mocked(shouldFetch).mockReturnValue(false);
    const action = paymentsActions.fetchRequested({ force: false });
    testSaga(fetchPaymentsWorker, action)
      .next()
      .select(selectPaymentsState)
      .next({ ids: [], fetchedAt: null })
      .isDone();

    expect(shouldFetch).toHaveBeenCalledWith({
      force: false,
      hasData: false,
      fetchedAt: null,
      durationValidity: PAYMENTS_DURATION_VALIDITY,
    });
  });

  it("fetches and dispatches success when shouldFetch returns true", () => {
    vi.mocked(shouldFetch).mockReturnValue(true);
    const action = paymentsActions.fetchRequested({ force: false });
    const payload = { total_amount_left_to_pay: 10, payments: [] };
    testSaga(fetchPaymentsWorker, action)
      .next()
      .select(selectPaymentsState)
      .next({ ids: [], fetchedAt: null })
      .call(fetchPayments)
      .next(payload)
      .put(paymentsActions.fetchSucceeded(payload));
  });

  it("dispatches error correctly", () => {
    vi.mocked(shouldFetch).mockReturnValue(true);
    const action = paymentsActions.fetchRequested({ force: false });
    testSaga(fetchPaymentsWorker, action)
      .next()
      .select(selectPaymentsState)
      .next({ ids: [], fetchedAt: null })
      .call(fetchPayments)
      .throw(new Error("error"))
      .put(paymentsActions.fetchFailed("Error fetching payments list"));
  });
});
