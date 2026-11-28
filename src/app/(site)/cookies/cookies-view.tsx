"use client";

import Link from "next/link";
import { site } from "@/config/site";
import { useCookieConsent } from "@/components/cookie-consent";
import { useLang } from "@/lib/i18n";

export function CookiesView() {
  const { lang } = useLang();
  const isEnglish = lang === "en";
  const { consent, ready, setConsent } = useCookieConsent();

  const state = !ready
    ? "…"
    : consent === "accepted"
      ? isEnglish
        ? "Accepted"
        : "Aceptadas"
      : consent === "rejected"
        ? isEnglish
          ? "Rejected"
          : "Rechazadas"
        : isEnglish
          ? "Not chosen yet"
          : "Sin elegir";

  return (
    <div className="py-14 md:py-20">
      <div className="mx-auto w-full max-w-site px-6">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-ink-deep px-4 text-small font-bold text-fg transition-colors duration-150 ease-out hover:bg-ink-deep hover:text-surface"
        >
          <span aria-hidden="true">←</span>
          {isEnglish ? "Back to home" : "Volver al inicio"}
        </Link>

        <p className="eyebrow mt-10">{isEnglish ? "Legal" : "Legal"}</p>

        <h1 className="mt-3 font-display text-h1 font-bold leading-heading tracking-title text-fg">
          Cookies
        </h1>

        <p className="mt-5 max-w-prose text-lead text-fg-muted">
          {isEnglish
            ? "What we store, why we ask, and how to change it. Plain language."
            : "Qué guardamos, por qué te preguntamos y cómo cambiarlo. En simple."}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="flex max-w-prose flex-col gap-9">
            <section>
              <h2 className="font-display text-h3 font-bold leading-heading text-fg">
                {isEnglish ? "What we store" : "Qué guardamos"}
              </h2>
              <ul className="mt-3 flex flex-col gap-3 text-body leading-relaxed text-fg-muted">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-fg">
                    —
                  </span>
                  <span>
                    {isEnglish
                      ? "Your choice, in the browser. It is not a cookie and never reaches the server: it only stops us from asking on every visit. You can delete it whenever you want."
                      : "Tu elección, en el navegador. No es una cookie y no viaja al servidor: solo sirve para no preguntarte en cada visita. Podés borrarla cuando quieras."}
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-fg">
                    —
                  </span>
                  <span>
                    {isEnglish
                      ? "If you accept: anonymous visit counting and site performance. It does not identify you or follow you across other sites."
                      : "Si aceptás: conteo anónimo de visitas y rendimiento del sitio. No te identifica ni te sigue por otros sitios."}
                  </span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="text-fg">
                    —
                  </span>
                  <span>
                    {isEnglish
                      ? "If you reject: everything works the same, we just don't measure your visit."
                      : "Si rechazás: todo funciona igual, simplemente no medimos tu visita."}
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-h3 font-bold leading-heading text-fg">
                {isEnglish ? "Why we ask" : "Por qué te preguntamos"}
              </h2>
              <p className="mt-3 text-body leading-relaxed text-fg-muted">
                {isEnglish
                  ? "Measuring is optional, so nothing loads until you decide. That is why the notice appears once and your answer is remembered."
                  : "La medición es opcional, así que no se carga nada hasta que decidas. Por eso el aviso aparece una vez y tu respuesta queda guardada."}
              </p>
            </section>

            <section>
              <h2 className="font-display text-h3 font-bold leading-heading text-fg">
                {isEnglish ? "What we don't do" : "Qué no hacemos"}
              </h2>
              <ul className="mt-3 flex flex-col gap-2 text-body leading-relaxed text-fg-muted">
                {[
                  isEnglish
                    ? "No advertising or retargeting."
                    : "Publicidad ni retargeting.",
                  isEnglish
                    ? "No user profiles and no selling data."
                    : "Perfiles de usuario ni venta de datos.",
                  isEnglish
                    ? "No login, forms or shopping cart."
                    : "Login, formularios ni carrito de compras.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-fg">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-h3 font-bold leading-heading text-fg">
                {isEnglish ? "Questions" : "Dudas"}
              </h2>
              <p className="mt-3 text-body leading-relaxed text-fg-muted">
                {isEnglish
                  ? "If you have questions about what we store, write to "
                  : "Si te queda alguna duda sobre lo que guardamos, escribinos a "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-bold text-fg underline underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-10 lg:self-start">
            <div className="border-2 border-ink-deep bg-surface p-6 shadow-[5px_5px_0_var(--ink-deep)]">
              <p className="eyebrow">{isEnglish ? "Your choice" : "Tu elección"}</p>
              <p className="mt-3 font-display text-h3 font-bold text-fg">
                {state}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setConsent("accepted")}
                  aria-pressed={consent === "accepted"}
                  className="min-h-11 rounded-full bg-ink-deep px-5 text-small font-bold text-surface transition-colors duration-150 ease-out hover:bg-ink"
                >
                  {isEnglish ? "Accept analytics" : "Aceptar analítica"}
                </button>
                <button
                  type="button"
                  onClick={() => setConsent("rejected")}
                  aria-pressed={consent === "rejected"}
                  className="min-h-11 rounded-full bg-fg/10 px-5 text-small font-bold text-fg transition-colors duration-150 ease-out hover:bg-fg/20"
                >
                  {isEnglish ? "Reject" : "Rechazar"}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
