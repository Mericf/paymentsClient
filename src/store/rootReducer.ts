import { combineReducers } from "@reduxjs/toolkit";
import { appReducer } from "./app";
import { paymentDrawerReducer } from "./paymentDrawer";
import { paymentsReducer } from "./paymentsList";
import { paymentDetailsReducer } from "./paymentDetails";
import { paymentsSortReducer } from "./paymentsSort";

export const rootReducer = combineReducers({
  app: appReducer,
  paymentDrawer: paymentDrawerReducer,
  payments: paymentsReducer,
  paymentDetails: paymentDetailsReducer,
  paymentsSort: paymentsSortReducer,
});
