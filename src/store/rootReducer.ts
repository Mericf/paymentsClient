import { combineReducers } from "@reduxjs/toolkit";
import { paymentsReducer } from "./paymentsList";
import { paymentDetailsReducer } from "./paymentDetails";

export const rootReducer = combineReducers({
  payments: paymentsReducer,
  paymentDetails: paymentDetailsReducer,
});
