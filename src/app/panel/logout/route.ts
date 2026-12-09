import { NextResponse } from "next/server";
import { closePanelAdminSession } from "@/lib/panel-admin-session";

export const dynamic = "force-dynamic";

/** Cierra la sesión con un POST normal y recarga el panel sin caché. */
export async function POST(request: Request) {
  await closePanelAdminSession();
  return NextResponse.redirect(new URL("/panel", request.url), 303);
}
