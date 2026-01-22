import { PaymentDrawerContainer } from "../payments/containers/PaymentDrawerContainer";

export default function PaymentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <PaymentDrawerContainer />
    </>
  );
}
