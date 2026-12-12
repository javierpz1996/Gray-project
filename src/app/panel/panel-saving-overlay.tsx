"use client";

import { useEffect, useState } from "react";

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  return input.url;
}

function requestMethod(input: RequestInfo | URL, init?: RequestInit): string {
  return (
    init?.method ?? (input instanceof Request ? input.method : "GET")
  ).toUpperCase();
}

/**
 * Aviso global de guardado del panel.
 *
 * Las acciones del panel son POST al mismo origen (Server Actions). En vez de
 * conectar un estado `saving` en cada formulario, observamos esos POST y
 * mostramos un aviso visible hasta que termina la respuesta.
 */
export function PanelSavingOverlay() {
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const originalFetch = window.fetch.bind(window);
    let active = 0;

    const wrappedFetch: typeof window.fetch = async (input, init) => {
      let sameOrigin = false;
      try {
        sameOrigin =
          new URL(requestUrl(input), window.location.href).origin ===
          window.location.origin;
      } catch {
        sameOrigin = false;
      }

      const isPanelSave = sameOrigin && requestMethod(input, init) === "POST";
      if (isPanelSave) {
        active += 1;
        setSaving(true);
      }

      try {
        return await originalFetch(input, init);
      } finally {
        if (isPanelSave) {
          active = Math.max(0, active - 1);
          if (active === 0) setSaving(false);
        }
      }
    };

    window.fetch = wrappedFetch;
    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  if (!saving) return null;

  return (
    <div
      className="pnl-saving-overlay"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="pnl-saving-card">
        <span className="pnl-saving-spinner" aria-hidden="true" />
        <div>
          <p>Guardando cambios…</p>
          <small>Esperá un momento, no cierres esta pestaña.</small>
        </div>
      </div>
    </div>
  );
}
