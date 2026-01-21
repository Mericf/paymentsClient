import type { SagaIterator } from "redux-saga";
import { cancel, delay, fork, put, select, take } from "redux-saga/effects";
import { paymentsActions } from "./paymentsSlice";
import { PAYMENTS_DURATION_VALIDITY } from "./constant";
import { selectPaymentsState } from "./selectors";

const FETCH_END_TYPES = [
  paymentsActions.fetchSucceeded.type,
  paymentsActions.fetchFailed.type,
];

export function* autoRefetchPaymentsWorker(): SagaIterator {
  while (true) {
    const { fetchedAt, status } = yield select(selectPaymentsState);

    if (!fetchedAt) {
      yield take(FETCH_END_TYPES);
      continue;
    }

    const timeSinceLastFetch = Date.now() - fetchedAt;
    if (timeSinceLastFetch < PAYMENTS_DURATION_VALIDITY) {
      yield delay(PAYMENTS_DURATION_VALIDITY - timeSinceLastFetch);
      continue;
    }

    if (status === "loading") {
      yield take(FETCH_END_TYPES);
      continue;
    }

    yield put(paymentsActions.fetchRequested({ force: true }));
    yield take(FETCH_END_TYPES);
  }
}

export function* autoRefetchPaymentsWatcher(): SagaIterator {
  while (true) {
    yield take(paymentsActions.autoRefetchStarted.type);
    const task = yield fork(autoRefetchPaymentsWorker);
    yield take(paymentsActions.autoRefetchStopped.type);
    yield cancel(task);
  }
}
