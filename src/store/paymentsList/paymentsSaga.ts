import type { PayloadAction } from "@reduxjs/toolkit";
import type { SagaIterator } from "redux-saga";
import { call, put, select, takeLatest } from "redux-saga/effects";
import { paymentsActions } from "./paymentsSlice";
import { fetchPayments } from "@/lib/api/paymentsListApi";
import type { RootState } from "@/store/store";
import { shouldFetch } from "@/store/helpers/shouldFetch";
import { PAYMENTS_DURATION_VALIDITY } from "./constant";
import type { PaymentsFetchRequestedPayload } from "./types";

export function* fetchPaymentsWorker(
  action: PayloadAction<PaymentsFetchRequestedPayload>
): SagaIterator {
  const force = action.payload?.force ?? false;
  const { ids, fetchedAt } = yield select((state: RootState) => state.payments);
  const shouldFetchList = shouldFetch({
    force,
    hasData: ids.length > 0,
    fetchedAt,
    durationValidity: PAYMENTS_DURATION_VALIDITY,
  });

  if (!shouldFetchList) {
    return;
  }

  try {
    const payments = yield call(fetchPayments);
    yield put(paymentsActions.fetchSucceeded(payments));
  } catch {
    yield put(paymentsActions.fetchFailed("Error fetching payments list"));
  }
}

export function* paymentsWatcher() {
  yield takeLatest(paymentsActions.fetchRequested.type, fetchPaymentsWorker);
}
