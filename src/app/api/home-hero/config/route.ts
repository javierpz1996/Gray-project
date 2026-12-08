import { NextResponse } from "next/server";
import {
  homeHeroMediaExists,
  readHomeHeroBannerHref,
  readHomeHeroYoutube,
} from "@/lib/home-hero-store";
import { parseYoutubeVideoId } from "@/lib/youtube";
import { PUBLIC_CACHE } from "@/lib/api-cache";

/** Estado del vídeo del hero para el reproductor de la home. */
export async function GET() {
  const [youtube, bannerHref, hasVideoFile] = await Promise.all([
    readHomeHeroYoutube(),
    readHomeHeroBannerHref(),
    homeHeroMediaExists("video"),
  ]);

  return NextResponse.json(
    {
      youtubeId: parseYoutubeVideoId(youtube),
      hasVideoFile,
      bannerHref,
    },
    { headers: { "Cache-Control": PUBLIC_CACHE } },
  );
}
