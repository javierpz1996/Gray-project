import { readSiteSettings } from "@/lib/site-settings";

/** Enlaces públicos de los banners del footer (los usa el cliente). */
export async function GET() {
  const settings = await readSiteSettings();
  return Response.json(
    {
      banner1Href: settings.footer.banner1Href,
      banner2Href: settings.footer.banner2Href,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
