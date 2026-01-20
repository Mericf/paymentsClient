import { all } from "redux-saga/effects";
import { paymentDetailsWatcher } from "./paymentDetails";
import { paymentsWatcher } from "./paymentsList";

export function* rootSaga() {
  yield all([paymentsWatcher(), paymentDetailsWatcher()]);
}
