import { describe, it, vi, afterEach } from "vitest";
import type { Task } from "redux-saga";
import { testSaga } from "redux-saga-test-plan";
import {
  autoRefetchPaymentsWatcher,
  autoRefetchPaymentsWorker,
} from "./autoRefetchPaymentsSaga";
import { paymentsActions } from "./paymentsSlice";
import { selectPaymentsState } from "./selectors";
import { PAYMENTS_DURATION_VALIDITY } from "./constant";

describe("autoRefetchPaymentsWorker", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("waits for first fetch to be complete when fetchedAt is missing", () => {
    testSaga(autoRefetchPaymentsWorker)
      .next()
      .select(selectPaymentsState)
      .next({ fetchedAt: null, status: "idle" })
      .take([
        paymentsActions.fetchSucceeded.type,
        paymentsActions.fetchFailed.type,
      ]);
  });

  it("delays for remaining time when data is still valid", () => {
    const now = PAYMENTS_DURATION_VALIDITY + 1000;
    vi.spyOn(Date, "now").mockReturnValue(now);
    testSaga(autoRefetchPaymentsWorker)
      .next()
      .select(selectPaymentsState)
      .next({ fetchedAt: now - 1000, status: "success" })
      .delay(PAYMENTS_DURATION_VALIDITY - 1000);
  });

  it("waits for fetch end when status is loading", () => {
    const now = PAYMENTS_DURATION_VALIDITY + 1000;
    vi.spyOn(Date, "now").mockReturnValue(now);
    testSaga(autoRefetchPaymentsWorker)
      .next()
      .select(selectPaymentsState)
      .next({
        fetchedAt: now - PAYMENTS_DURATION_VALIDITY - 1,
        status: "loading",
      })
      .take([
        paymentsActions.fetchSucceeded.type,
        paymentsActions.fetchFailed.type,
      ]);
  });

  it("dispatches fetchRequested and waits for end", () => {
    const now = PAYMENTS_DURATION_VALIDITY + 1000;
    vi.spyOn(Date, "now").mockReturnValue(now);
    testSaga(autoRefetchPaymentsWorker)
      .next()
      .select(selectPaymentsState)
      .next({
        fetchedAt: now - PAYMENTS_DURATION_VALIDITY - 1,
        status: "success",
      })
      .put(paymentsActions.fetchRequested({ force: true }))
      .next()
      .take([
        paymentsActions.fetchSucceeded.type,
        paymentsActions.fetchFailed.type,
      ]);
  });
});

describe("autoRefetchPaymentsWatcher", () => {
  it("starts and stops the worker based actions catched", () => {
    const task = {} as Task;
    testSaga(autoRefetchPaymentsWatcher)
      .next()
      .take(paymentsActions.autoRefetchStarted.type)
      .next()
      .fork(autoRefetchPaymentsWorker)
      .next(task)
      .take(paymentsActions.autoRefetchStopped.type)
      .next()
      .cancel(task);
  });
});
