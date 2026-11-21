"use client";

import { useEffect, useState } from "react";
import "./scroll-top-button.css";

/** Botón flotante para volver arriba cuando se pasó la mitad de la página. */
export function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(max > 0 && window.scrollY > max * 0.5);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      className="scroll-top"
      data-visible={visible}
      aria-label="Volver arriba"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <img
        src="/media/diseno2/ir-arriba/scroll-top-1.png"
        alt=""
        width={1312}
        height={1199}
        className="scroll-top__img scroll-top__img--a"
      />
      <img
        src="/media/diseno2/ir-arriba/scroll-top-2.png"
        alt=""
        width={1536}
        height={1024}
        className="scroll-top__img scroll-top__img--b"
      />
    </button>
  );
}
