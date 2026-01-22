"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  paymentDrawerActions,
  selectPaymentDrawerSelectedId,
} from "@/store/paymentDrawer";
import { selectAppLoading } from "@/store/app";
import { buildPaymentPath, PAYMENTS_HOME_PATH } from "../utils/routing";

export function usePaymentsUI(routeSelectedId?: string) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const drawerSelectedId = useAppSelector(selectPaymentDrawerSelectedId);
  const appLoading = useAppSelector(selectAppLoading);
  const resolvedSelectedId = routeSelectedId ?? drawerSelectedId;

  const handlePaymentClick = (paymentId: string) => {
    const normalizedId = paymentId.trim();
    if (!normalizedId) {
      return;
    }
    dispatch(paymentDrawerActions.openDrawer(normalizedId));
    router.push(buildPaymentPath(normalizedId));
  };

  const handleCloseDrawer = () => {
    dispatch(paymentDrawerActions.closeDrawer());
    router.push(PAYMENTS_HOME_PATH);
  };

  return {
    selectedId: resolvedSelectedId,
    isDrawerOpen: Boolean(resolvedSelectedId),
    appLoading,
    onPaymentClick: handlePaymentClick,
    onCloseDrawer: handleCloseDrawer,
  };
}
