import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { WindbreakerClone } from "./diseno-3/windbreaker-clone";
import { PromoPopup } from "@/components/promo-popup";
import "./diseno-3/windbreaker.css";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

const FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=M+PLUS+1p:wght@300;400;500;700;800;900&family=Noto+Sans+JP:wght@100;200;300;400;500;600;700;800;900&display=swap";

/** Home del proyecto: Diseño 3. */
export default function Page() {
  return (
    <>
      <style>{`html, body { background-color: #ffffff !important; color-scheme: light; }`}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONTS} />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/yakuhanjp@4.0.0/dist/css/yakuhanjp.css"
      />
      <WindbreakerClone />
      <PromoPopup />
    </>
  );
}
