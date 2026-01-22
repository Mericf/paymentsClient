"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  paymentDrawerActions,
  selectPaymentDrawerOpen,
  selectPaymentDrawerSelectedId,
} from "@/store/paymentDrawer";
import { selectPaymentById } from "@/store/paymentsList";
import { Drawer } from "../../components/Drawer";
import { usePaymentDetails } from "../hooks/usePaymentDetails";
import { DrawerPaymentContent } from "../components/DrawerPaymentContent";
import { getPaymentIdFromParams, PAYMENTS_HOME_PATH } from "../utils/routing";

export function PaymentDrawerContainer() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams();
  const selectedId = getPaymentIdFromParams(params) ?? undefined;
  const isDrawerOpen = useAppSelector(selectPaymentDrawerOpen);
  const drawerSelectedId = useAppSelector(selectPaymentDrawerSelectedId);
  const resolvedSelectedId = selectedId ?? drawerSelectedId;
  const selectedPaymentListItem = useAppSelector((state) =>
    resolvedSelectedId
      ? selectPaymentById(state, resolvedSelectedId)
      : undefined
  );

  useEffect(() => {
    if (selectedId) {
      dispatch(paymentDrawerActions.openDrawer(selectedId));
      return;
    }
    dispatch(paymentDrawerActions.closeDrawer());
  }, [dispatch, selectedId]);

  const {
    selectedPayment,
    selectedPaymentStatus,
    selectedPaymentError,
    installments,
  } = usePaymentDetails(resolvedSelectedId);

  const isLoading = selectedPaymentStatus === "loading";
  const isError = selectedPaymentStatus === "error";
  const isReady =
    (selectedPaymentStatus === "success" && !!selectedPayment) || isError;
  const showSkeleton = isDrawerOpen && isLoading;
  const showContent = isDrawerOpen && (isReady || isLoading);

  const handleClose = () => {
    dispatch(paymentDrawerActions.closeDrawer());
    router.push(PAYMENTS_HOME_PATH);
  };

  return (
    <Drawer open={isDrawerOpen} onClose={handleClose}>
      <DrawerPaymentContent
        selectedPayment={selectedPayment}
        merchantName={selectedPaymentListItem?.merchant_display_name}
        isLoading={isLoading}
        isError={isError}
        errorMessage={selectedPaymentError}
        installments={installments}
        showSkeleton={showSkeleton}
        showContent={showContent}
        onClose={handleClose}
      />
    </Drawer>
  );
}
