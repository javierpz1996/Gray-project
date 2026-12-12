import { NextResponse } from "next/server";
import { readExclusiveVideos } from "@/lib/exclusive-videos";
import { parseTikTokVideoId } from "@/lib/tiktok";
import { parseYoutubeVideoId } from "@/lib/youtube";
import type { ExclusiveVideoPublic } from "@/content/exclusive-videos";
import { PUBLIC_CACHE } from "@/lib/api-cache";

/** Lista viva de VIDEOS EXCLUSIVOS para la home. */
export async function GET() {
  const videos = await readExclusiveVideos();
  const payload: ExclusiveVideoPublic[] = [];

  for (const item of videos) {
    const posterUrl = item.hasPoster
      ? `/api/exclusive-video/poster/${item.id}?v=${encodeURIComponent(item.updatedAt)}`
      : item.posterUrl;
    if (!posterUrl) continue;

    const videoSrc = item.hasVideoFile
      ? `/api/exclusive-video/file/${item.id}?v=${encodeURIComponent(item.updatedAt)}`
      : item.videoUrl;
    const youtubeId = videoSrc ? parseYoutubeVideoId(videoSrc) : null;
    const tiktokId = videoSrc ? parseTikTokVideoId(videoSrc) : null;
    const modal = youtubeId
      ? `youtube:${youtubeId}`
      : tiktokId
        ? `tiktok:${tiktokId}`
        : videoSrc
          ? `video:${videoSrc}`
          : `image:${posterUrl}`;

    payload.push({ id: item.id, posterUrl, modal });
  }

  return NextResponse.json(
    { videos: payload },
    { headers: { "Cache-Control": PUBLIC_CACHE } },
  );
}
