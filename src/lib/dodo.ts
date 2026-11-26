import DodoPayments from "dodopayments";

let client: DodoPayments | null = null;

/**
 * Cliente de Dodo Payments. Solo se importa desde route handlers / server
 * components: la API key nunca debe llegar al navegador.
 */
export function getDodoClient(): DodoPayments {
  const bearerToken = process.env.DODO_PAYMENTS_API_KEY?.trim();
  if (!bearerToken) {
    throw new Error("Falta DODO_PAYMENTS_API_KEY en el entorno.");
  }

  if (!client) {
    client = new DodoPayments({
      bearerToken,
      // Por seguridad, cualquier valor distinto de "live_mode" usa test_mode.
      environment:
        process.env.DODO_PAYMENTS_ENVIRONMENT?.trim() === "live_mode"
          ? "live_mode"
          : "test_mode",
    });
  }

  return client;
}
