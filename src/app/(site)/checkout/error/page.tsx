import type { Metadata } from "next";
import { CheckoutErrorView } from "../status-view";

export const metadata: Metadata = {
  title: "No se pudo iniciar el pago",
  robots: { index: false, follow: false },
};

export default function CheckoutErrorPage() {
  return <CheckoutErrorView />;
}
