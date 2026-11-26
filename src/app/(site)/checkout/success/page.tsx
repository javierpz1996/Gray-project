import type { Metadata } from "next";
import { CheckoutSuccessView } from "../status-view";

export const metadata: Metadata = {
  title: "Pago completado",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return <CheckoutSuccessView />;
}
