import { cacheLife, cacheTag } from "next/cache";
import { readBooks } from "@/lib/books";
import {
  readExclusiveVideos,
} from "@/lib/exclusive-videos";
import { homeHeroMediaExists, readHomeHeroYoutube } from "@/lib/home-hero-store";
import { readNewsBanners } from "@/lib/news-banners";
import { readPromotions } from "@/lib/promotion";
import { parseYoutubeVideoId } from "@/lib/youtube";
import type { BookPublic } from "@/content/books";
import type { ExclusiveVideoPublic } from "@/content/exclusive-videos";
import type { NewsBannerPublic } from "@/content/news-banners";
import { promotionImageUrl, type PromotionPublic } from "@/content/promotion";

const LIFE = "minutes";

export async function getHomeNews(): Promise<NewsBannerPublic[]> {
  "use cache";
  cacheLife(LIFE);
  cacheTag("home:news");

  const banners = await readNewsBanners();
  return banners.map((banner) => ({
    id: banner.id,
    title: banner.title,
    subtitle: banner.subtitle,
    href: banner.href,
    imageUrl:
      banner.imageUrl ||
      (banner.hasImage
        ? `/api/news-banner/${banner.id}?v=${encodeURIComponent(banner.updatedAt)}`
        : ""),
  }));
}

export async function getHomeVideos(): Promise<ExclusiveVideoPublic[]> {
  "use cache";
  cacheLife(LIFE);
  cacheTag("home:videos");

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
    const modal = youtubeId
      ? `youtube:${youtubeId}`
      : videoSrc
        ? `video:${videoSrc}`
        : `image:${posterUrl}`;

    payload.push({ id: item.id, posterUrl, modal });
  }

  return payload;
}

export async function getHomeBooks(): Promise<BookPublic[]> {
  "use cache";
  cacheLife(LIFE);
  cacheTag("home:books");

  const books = await readBooks();
  return books
    .map((book) => {
      const imageUrl = book.hasImage
        ? `/api/book/${book.id}?v=${encodeURIComponent(book.updatedAt)}`
        : book.imageUrl;
      return {
        id: book.id,
        slug: book.slug,
        title: book.title,
        detail: book.detail,
        detailTitle: book.detailTitle,
        detailSubtitle: book.detailSubtitle,
        imageUrl,
        code: book.code,
        note: book.note,
        price: book.price,
        discount: book.discount,
        vertical: book.vertical,
        topics: book.topics,
        gallery: book.gallery,
        feature1: book.feature1,
        feature2: book.feature2,
        end: book.end,
      } satisfies BookPublic;
    })
    .filter((book) => Boolean(book.imageUrl));
}

export async function getHomeHeroConfig(): Promise<{
  youtubeId: string | null;
  hasVideoFile: boolean;
}> {
  "use cache";
  cacheLife(LIFE);
  cacheTag("home:hero");

  const [youtube, hasVideoFile] = await Promise.all([
    readHomeHeroYoutube(),
    homeHeroMediaExists("video"),
  ]);

  return {
    youtubeId: parseYoutubeVideoId(youtube),
    hasVideoFile,
  };
}

export async function getHomePromos(): Promise<PromotionPublic[]> {
  "use cache";
  cacheLife(LIFE);
  cacheTag("home:promos");

  const promos = await readPromotions();
  return promos
    .filter(
      (promo) =>
        promo.enabled && (promo.hasImage || promotionImageUrl(promo.imageUrl)),
    )
    .map((promo) => ({
      enabled: true,
      confetti: promo.confetti,
      title: promo.title,
      description: promo.description,
      imageUrl: promo.hasImage
        ? `/api/promotion/image/${promo.id}?v=${encodeURIComponent(promo.updatedAt)}`
        : promotionImageUrl(promo.imageUrl),
      version: promo.updatedAt,
    }));
}

export async function getHomeData() {
  const [news, videos, books, hero, promos] = await Promise.all([
    getHomeNews(),
    getHomeVideos(),
    getHomeBooks(),
    getHomeHeroConfig(),
    getHomePromos(),
  ]);

  return { news, videos, books, hero, promos };
}
