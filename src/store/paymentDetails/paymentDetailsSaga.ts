import type { PayloadAction } from "@reduxjs/toolkit";
import type { SagaIterator } from "redux-saga";
import { call, put, select, takeEvery } from "redux-saga/effects";
import { paymentDetailsActions } from "./paymentDetailsSlice";
import { fetchPaymentDetails } from "@/lib/api/paymentDetailsApi";
import type { RootState } from "@/store/store";
import { PAYMENT_DETAILS_DURATION_VALIDITY } from "./constant";
import { shouldFetch } from "@/store/helpers/shouldFetch";
import type { PaymentDetailsFetchRequestedPayload } from "./types";

export function* fetchPaymentDetailsWorker(
  action: PayloadAction<PaymentDetailsFetchRequestedPayload>
): SagaIterator {
  const { id, force } = action.payload;
  const currentPaymentDetailsData: RootState["paymentDetails"] = yield select(
    (state: RootState) => state.paymentDetails
  );
  const cachedData = currentPaymentDetailsData.entities[id];
  const fetchedAt = currentPaymentDetailsData.fetchedAtById[id];
  const shouldFetchData = shouldFetch({
    force: !!force,
    hasData: cachedData !== undefined,
    fetchedAt,
    durationValidity: PAYMENT_DETAILS_DURATION_VALIDITY,
  });

  if (!shouldFetchData) {
    return;
  }

  try {
    const data = yield call(fetchPaymentDetails, id);
    yield put(paymentDetailsActions.fetchSucceeded({ id, data }));
  } catch {
    yield put(
      paymentDetailsActions.fetchFailed({
        id,
        error: "Error trying to fetch payment detail by id",
      })
    );
  }
}

export function* paymentDetailsWatcher() {
  yield takeEvery(
    paymentDetailsActions.fetchRequested.type,
    fetchPaymentDetailsWorker
  );
}
