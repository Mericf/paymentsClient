import { all } from "redux-saga/effects";
import { paymentDetailsWatcher } from "./paymentDetails";
import { autoRefetchPaymentsWatcher, paymentsWatcher } from "./paymentsList";

export function* rootSaga() {
  yield all([paymentsWatcher(), autoRefetchPaymentsWatcher(), paymentDetailsWatcher()]);
}
