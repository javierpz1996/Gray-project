import { readSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

/** Redes del footer (fijas y personalizadas) para páginas sin props. */
export async function GET() {
  const settings = await readSiteSettings();
  return Response.json(
    { social: settings.social },
    { headers: { "Cache-Control": "no-store" } },
  );
}
