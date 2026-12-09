import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const COOKIE = "panel_admin";

/** El panel siempre pide la contraseña configurada en ADMIN_PASSWORD. */
export const panelPasswordEnabled = true;

function expectedToken(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  /* v2 invalida las sesiones que se abrieron cuando el panel no pedía pass. */
  return createHmac("sha256", password).update("panel-admin-v2").digest("hex");
}

/**
 * La cookie debe ser `secure` solo cuando la petición llega por HTTPS.
 * Atarla a NODE_ENV rompía el acceso al probar el build por IP local (http).
 */
async function isHttps(): Promise<boolean> {
  const store = await headers();
  const proto = store.get("x-forwarded-proto");
  return proto === "https";
}

export async function isPanelAdmin(): Promise<boolean> {
  const expected = expectedToken();
  if (!expected) return false;
  const jar = await cookies();
  const current = jar.get(COOKIE)?.value;
  if (!current || current.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(current), Buffer.from(expected));
}

export async function openPanelAdminSession(): Promise<void> {
  const token = expectedToken();
  if (!token) {
    throw new Error("Falta ADMIN_PASSWORD.");
  }
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: await isHttps(),
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function closePanelAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export function passwordMatches(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(password);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
