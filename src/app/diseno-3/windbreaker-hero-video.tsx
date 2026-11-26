"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULT_HERO_YOUTUBE_ID } from "@/content/home-hero";
import { useT } from "@/lib/i18n";

type WindbreakerHeroVideoProps = {
  /** ID de YouTube del vídeo que se muestra en el héroe. */
  videoId?: string;
};

const EMBED = "https://www.youtube.com/embed";

type YTPlayer = {
  mute: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
};

type YTEvent = { target: YTPlayer; data: number };

type YouTubeApi = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (event: YTEvent) => void;
        onStateChange: (event: YTEvent) => void;
      };
    },
  ) => YTPlayer;
};

let youtubeApi: Promise<YouTubeApi> | null = null;

/** Carga la IFrame API de YouTube una sola vez. */
function loadYouTubeApi(): Promise<YouTubeApi> {
  if (youtubeApi) return youtubeApi;

  youtubeApi = new Promise<YouTubeApi>((resolve) => {
    const scope = window as Window & {
      YT?: YouTubeApi;
      onYouTubeIframeAPIReady?: () => void;
    };

    if (scope.YT?.Player) {
      resolve(scope.YT);
      return;
    }

    const previous = scope.onYouTubeIframeAPIReady;
    scope.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (scope.YT) resolve(scope.YT);
    };

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.append(script);
  });

  return youtubeApi;
}

/**
 * PV en la esquina inferior derecha del héroe, como el de diseño 2.
 * Va posicionado sobre la primera pantalla y se desplaza con la página.
 */
export function WindbreakerHeroVideo({
  videoId = DEFAULT_HERO_YOUTUBE_ID,
}: WindbreakerHeroVideoProps) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [config, setConfig] = useState<{
    youtubeId: string | null;
    hasVideoFile: boolean;
  } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hostRef = useRef<HTMLSpanElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);

  /* El panel puede sustituir el vídeo por un archivo propio o por otra URL
     de YouTube. */
  useEffect(() => {
    let cancelled = false;
    fetch("/api/home-hero/config", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { youtubeId?: unknown; hasVideoFile?: unknown } | null) => {
        if (cancelled) return;
        setConfig({
          youtubeId:
            typeof data?.youtubeId === "string" ? data.youtubeId : null,
          hasVideoFile: Boolean(data?.hasVideoFile),
        });
      })
      .catch(() => {
        if (!cancelled) {
          setConfig({ youtubeId: null, hasVideoFile: false });
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const customVideo = Boolean(config?.hasVideoFile);
  const activeYoutube = config?.youtubeId || videoId;

  /* Se queda pegado a la esquina inferior derecha de la imagen del héroe:
     mientras la imagen llena la pantalla, flota abajo; cuando su borde
     inferior sube, el vídeo sube con él.

     En mobile se evita leer/escribir layout en cada frame: el vídeo queda
     fijo abajo mientras el hero esté en pantalla. */
  useEffect(() => {
    const button = buttonRef.current;
    const hero = document.querySelector<HTMLElement>(".p-header-kv");
    if (!button || !hero) return;

    if (window.matchMedia("(max-width: 899px)").matches) {
      /* En mobile se mantiene la misma posición que en escritorio, pero
         moviendo con transform (compositor) en vez de `bottom` (layout).
         Además se pausa el iframe mientras se scrollea. */
      button.style.bottom = "12px";
      button.style.willChange = "transform";

      let frame = 0;
      let idle = 0;

      const update = () => {
        frame = 0;
        const rect = hero.getBoundingClientRect();
        const shift = Math.max(0, window.innerHeight - rect.bottom);
        button.style.transform =
          shift > 0 ? `translate3d(0, ${-Math.round(shift)}px, 0)` : "";
        button.style.visibility = rect.bottom <= 0 ? "hidden" : "visible";
      };

      const onScroll = () => {
        playerRef.current?.pauseVideo();
        window.clearTimeout(idle);
        idle = window.setTimeout(() => {
          playerRef.current?.playVideo();
        }, 220);
        if (frame) return;
        frame = window.requestAnimationFrame(update);
      };

      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.clearTimeout(idle);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) window.cancelAnimationFrame(frame);
        button.style.transform = "";
        button.style.willChange = "";
      };
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const bottom = Math.max(0, window.innerHeight - rect.bottom) + 12;
      button.style.bottom = `${Math.round(bottom)}px`;
      button.style.visibility = rect.bottom <= 0 ? "hidden" : "visible";
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* Reproductor mudo en bucle. La portada tapa el reproductor hasta que
     YouTube confirma que está reproduciendo: así nunca se ven su título ni
     su logo. */
  useEffect(() => {
    if (!config || config.hasVideoFile) return;
    const host = hostRef.current;
    if (!host) return;
    if (!activeYoutube) return;

    let player: YTPlayer | null = null;
    let cancelled = false;
    const container = document.createElement("div");
    container.className = "wb3-pv__player";
    host.append(container);

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      player = new YT.Player(container, {
        videoId: activeYoutube,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: activeYoutube,
          controls: 0,
          fs: 0,
          cc_load_policy: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          disablekb: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady: (event) => {
            playerRef.current = event.target;
            event.target.mute();
            event.target.playVideo();
          },
          onStateChange: (event) => setPlaying(event.data === 1),
        },
      });
    });

    return () => {
      cancelled = true;
      playerRef.current = null;
      player?.destroy();
      container.remove();
    };
  }, [activeYoutube, config]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const modalParams = new URLSearchParams({
    autoplay: "1",
    cc_load_policy: "0",
    rel: "0",
    playsinline: "1",
  });

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="wb3-pv"
        aria-label={t("Reproducir vídeo")}
        onClick={() => setOpen(true)}
      >
        <span className="wb3-pv__frame">
          {customVideo ? (
            <video
              className="wb3-pv__media"
              src="/api/home-hero/video"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <>
              <span
                ref={hostRef}
                className="wb3-pv__media"
                aria-hidden="true"
              />
              <img
                className="wb3-pv__poster"
                data-playing={playing}
                src={`https://i.ytimg.com/vi/${activeYoutube}/maxresdefault.jpg`}
                alt=""
                onError={(event) => {
                  const img = event.currentTarget;
                  if (!img.dataset.fallback) {
                    img.dataset.fallback = "1";
                    img.src = `https://i.ytimg.com/vi/${activeYoutube}/hqdefault.jpg`;
                  }
                }}
              />
            </>
          )}
          <span className="wb3-pv__play" aria-hidden>
            <svg
              className="wb3-pv__icon"
              viewBox="0 0 57 57"
              focusable="false"
            >
              <circle cx="28.5" cy="28.5" r="28.5" fill="currentColor" />
              <path d="M21 39.34V18.06L39.43 28.7Z" fill="#fff" />
            </svg>
          </span>
        </span>
      </button>

      {open ? (
        <div
          className="wb3-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t("Vídeo")}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <button
            type="button"
            className="wb3-modal__close"
            aria-label={t("Cerrar vídeo")}
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          <div className="wb3-modal__body">
            {customVideo ? (
              <video
                className="wb3-pv__modal-video"
                src="/api/home-hero/video"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <iframe
                className="wb3-pv__modal-video"
                src={`${EMBED}/${activeYoutube}?${modalParams.toString()}`}
                title={t("Vídeo")}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
