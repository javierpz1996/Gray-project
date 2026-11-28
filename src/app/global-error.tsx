"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error("[global] Error:", error);

  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#2b2b2f",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "42rem" }}>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: ".24em",
              textTransform: "uppercase",
              opacity: 0.6,
            }}
          >
            Error
          </p>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(32px, 7vw, 64px)",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            Algo salió mal
          </h1>
          <p style={{ margin: "20px 0 0", lineHeight: 1.6, opacity: 0.75 }}>
            No pudimos cargar el sitio. Probá de nuevo en unos segundos.
          </p>
          <div style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                padding: "14px 22px",
                border: "2px solid #fff",
                background: "#fff",
                color: "#000",
                fontWeight: 700,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Reintentar
            </button>
            {/* En un error global se fuerza recarga completa. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                padding: "14px 22px",
                border: "2px solid #fff",
                color: "#fff",
                fontWeight: 700,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              Volver al inicio
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
