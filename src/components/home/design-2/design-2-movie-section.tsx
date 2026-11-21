"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { design2MovieVideos, type Design2MovieVideo } from "@/content/design-2-movie";
import "./design-2-movie-section.css";

function mod(n: number, count: number) {
  return ((n % count) + count) % count;
}

function getDesign2MovieVideo(index: number): Design2MovieVideo {
  const n = design2MovieVideos.length;
  const at = design2MovieVideos[mod(index, n)];
  const first = design2MovieVideos[0];
  if (at) return at;
  if (first) return first;
  throw new Error("design2MovieVideos no puede estar vacío");
}

function MovieArrow({
  direction,
  onClick,
  label,
  className = "d2-movie-section__arrow",
}: {
  direction: "left" | "right";
  onClick: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      aria-label={label}
      data-side={direction}
    >
      <svg viewBox="0 0 24 14" aria-hidden>
        {direction === "left" ? (
          <path
            fill="currentColor"
            d="M14.2 1.4 7.6 7l6.6 5.6-1.8 2.2L3.8 7l8.6-6.8z"
          />
        ) : (
          <path
            fill="currentColor"
            d="M9.8 1.4 16.4 7l-6.6 5.6 1.8 2.2L20.2 7l-8.6-6.8z"
          />
        )}
      </svg>
    </button>
  );
}

function MovieCard({
  item,
  isActive,
  onActivate,
}: {
  item: Design2MovieVideo;
  isActive: boolean;
  onActivate: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={
        isActive ? "d2-movie-section__card is-active" : "d2-movie-section__card"
      }
      onClick={onActivate}
    >
      <span className="d2-movie-section__card-media">
        <Image
          src={item.posterSrc}
          alt=""
          width={960}
          height={540}
          unoptimized
          className="d2-movie-section__poster"
        />
        {isActive ? (
          <span className="d2-movie-section__play" aria-hidden>
            <svg viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.92" />
              <path className="d2-movie-section__play-icon" d="M20 15.5v17l14-8.5z" />
            </svg>
          </span>
        ) : null}
      </span>
    </button>
  );
}

export function Design2MovieSection() {
  const count = design2MovieVideos.length;
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeItem = getDesign2MovieVideo(active);

  const go = useCallback(
    (index: number) => {
      setActive(mod(index, count));
    },
    [count],
  );

  const goPrev = useCallback(() => go(active - 1), [active, go]);
  const goNext = useCallback(() => go(active + 1), [active, go]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen || !videoRef.current) return;
    const el = videoRef.current;
    el.currentTime = 0;
    void el.play().catch(() => {});
  }, [modalOpen, active]);

  const prevIndex = mod(active - 1, count);
  const nextIndex = mod(active + 1, count);
  const prevItem = getDesign2MovieVideo(prevIndex);
  const nextItem = getDesign2MovieVideo(nextIndex);
  const centerMode = count >= 3;

  return (
    <section className="d2-movie-section" id="videos" aria-label="Vídeos">
      <div className="d2-movie-section__frame">
        <div className="d2-movie-section__grid" aria-hidden />
        <div className="d2-movie-section__inner">
          <div
            className="d2-movie-section__rail"
            data-layout={centerMode ? "center" : "simple"}
            role="tablist"
            aria-label="Vídeos"
          >
            {centerMode ? (
              <>
                <div className="d2-movie-section__peek d2-movie-section__peek--prev">
                  <MovieCard
                    item={prevItem}
                    isActive={false}
                    onActivate={() => go(prevIndex)}
                  />
                </div>

                <div className="d2-movie-section__center">
                  <div className="d2-movie-section__center-stage">
                    {count > 1 ? (
                      <MovieArrow
                        direction="left"
                        onClick={goPrev}
                        label="Video anterior"
                        className="d2-movie-section__arrow d2-movie-section__arrow--on-card"
                      />
                    ) : null}
                    <MovieCard
                      item={activeItem}
                      isActive
                      onActivate={() => setModalOpen(true)}
                    />
                    {count > 1 ? (
                      <MovieArrow
                        direction="right"
                        onClick={goNext}
                        label="Video siguiente"
                        className="d2-movie-section__arrow d2-movie-section__arrow--on-card"
                      />
                    ) : null}
                  </div>
                </div>

                <div className="d2-movie-section__peek d2-movie-section__peek--next">
                  <MovieCard
                    item={nextItem}
                    isActive={false}
                    onActivate={() => go(nextIndex)}
                  />
                </div>
              </>
            ) : (
              <div className="d2-movie-section__simple">
                {design2MovieVideos.map((item, index) => (
                  <MovieCard
                    key={item.caption}
                    item={item}
                    isActive={index === active}
                    onActivate={() => {
                      if (index === active) {
                        setModalOpen(true);
                        return;
                      }
                      go(index);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {modalOpen ? (
        <div
          className="d2-movie-section__modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
        >
          <button
            type="button"
            className="d2-movie-section__modal-close"
            onClick={() => setModalOpen(false)}
          >
            Cerrar
          </button>
          <video
            ref={videoRef}
            key={active}
            className="d2-movie-section__modal-video"
            src={activeItem.videoSrc}
            controls
            playsInline
            preload="auto"
          />
        </div>
      ) : null}
    </section>
  );
}