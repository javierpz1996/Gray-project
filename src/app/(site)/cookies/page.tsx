import type { Metadata } from "next";
import { CookiesView } from "./cookies-view";

export const metadata: Metadata = {
  title: "Cookies",
  description:
    "Qué guarda este sitio, para qué sirve y cómo cambiar tu elección de cookies.",
  alternates: { canonical: "/cookies" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CookiesView />;
}
