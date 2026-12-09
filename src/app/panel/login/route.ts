import { NextResponse } from "next/server";
import {
  openPanelAdminSession,
  panelPasswordEnabled,
  passwordMatches,
} from "@/lib/panel-admin-session";

export const dynamic = "force-dynamic";

/** Login del panel: POST normal con redirect completo para refrescar la sesión. */
export async function POST(request: Request) {
  const formData = await request.formData();
  const password = String(formData.get("password") ?? "").trim();
  const target = new URL("/panel", request.url);

  if (panelPasswordEnabled) {
    if (!process.env.ADMIN_PASSWORD) {
      target.searchParams.set("error", "config");
      return NextResponse.redirect(target, 303);
    }
    if (!passwordMatches(password)) {
      target.searchParams.set("error", "clave");
      return NextResponse.redirect(target, 303);
    }
  }

  await openPanelAdminSession();
  return NextResponse.redirect(target, 303);
}
