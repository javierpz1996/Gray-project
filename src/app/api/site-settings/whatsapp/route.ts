import { readSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

/** Número público de WhatsApp configurado desde el panel. */
export async function GET() {
  const settings = await readSiteSettings();
  return Response.json(
    { whatsappPhone: settings.whatsappPhone },
    { headers: { "Cache-Control": "no-store" } },
  );
}
