import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  homeHeroMediaExists,
  homeHeroMediaRevision,
  homeHeroStorageReady,
  readHomeHeroBannerHref,
  readHomeHeroYoutube,
} from "@/lib/home-hero-store";
import { newsBannersReady, readNewsBanners } from "@/lib/news-banners";
import {
  exclusiveVideosReady,
  readExclusiveVideos,
} from "@/lib/exclusive-videos";
import { booksReady, readBooks } from "@/lib/books";
import { promotionsReady, readPromotions } from "@/lib/promotion";
import { readResources, resourcesReady as resourcesTableReady } from "@/lib/resources";
import {
  readSiteMediaVersions,
  readSiteSettings,
  siteMediaReady,
  siteSettingsReady,
} from "@/lib/site-settings";
import { isPanelAdmin, panelPasswordEnabled } from "@/lib/panel-admin-session";
import { PanelHome } from "./panel-home";
import { PanelSavingOverlay } from "./panel-saving-overlay";
import "./panel.css";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

const errors: Record<string, string> = {
  clave: "La contraseña no coincide. Revisá mayúsculas/minúsculas.",
  config: "Falta ADMIN_PASSWORD en el entorno.",
};

function PanelFallback() {
  return (
    <main className="pnl pnl--loading">
      <p>Cargando el panel…</p>
    </main>
  );
}

async function PanelScreen({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const signedIn = await isPanelAdmin();
  const error = params.error ? errors[params.error] : undefined;

  if (!signedIn) {
    return (
      <main className="pnl-login">
        <div className="pnl-login__brand" aria-hidden>
          <span>GRAYBY</span>
          <b>PANEL</b>
        </div>

        <form
          action="/panel/login"
          method="post"
          className="pnl-login__form"
        >
          <p className="pnl-kicker">
            {panelPasswordEnabled ? "Acceso privado" : "Acceso al panel"}
          </p>
          <h1>Entrar al panel</h1>
          <p className="pnl-login__lead">
            Editá el contenido del sitio: portada, novedades, libros,
            promociones y recursos.
          </p>

          {panelPasswordEnabled ? (
            <label className="pnl-field">
              <span>Contraseña</span>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
              />
            </label>
          ) : null}

          {error ? (
            <p className="pnl-notice pnl-notice--error" role="alert">
              {error}
            </p>
          ) : null}

          <button className="pnl-btn pnl-btn--solid" type="submit">
            Entrar
          </button>
        </form>
      </main>
    );
  }

  const [
    revision,
    youtubeUrl,
    bannerHref,
    hasVideoFile,
    storageReady,
    news,
    newsReady,
    videos,
    videosReady,
    books,
    booksStorageReady,
    promos,
    promosReady,
    resources,
    resourcesReady,
    settings,
    mediaVersions,
    settingsReady,
    mediaReady,
  ] = await Promise.all([
    homeHeroMediaRevision(),
    readHomeHeroYoutube(),
    readHomeHeroBannerHref(),
    homeHeroMediaExists("video"),
    homeHeroStorageReady(),
    readNewsBanners(),
    newsBannersReady(),
    readExclusiveVideos(),
    exclusiveVideosReady(),
    readBooks(),
    booksReady(),
    readPromotions(),
    promotionsReady(),
    readResources(true),
    resourcesTableReady(),
    readSiteSettings(),
    readSiteMediaVersions(),
    siteSettingsReady(),
    siteMediaReady(),
  ]);

  return (
    <div className="pnl">
      <header className="pnl-head">
        <Link className="pnl-head__brand" href="/">
          <span>GRAYBY</span>
          <b>PANEL</b>
        </Link>

        <p className="pnl-head__title">Contenido del sitio</p>

        <div className="pnl-head__actions">
          <Link className="pnl-btn pnl-btn--ghost" href="/" target="_blank">
            Ver el sitio
          </Link>
          <form action="/panel/logout" method="post">
            <button className="pnl-btn pnl-btn--ghost" type="submit">
              Salir
            </button>
          </form>
        </div>
      </header>

      <main className="pnl-main">
        {!storageReady ? (
          <p className="pnl-alert" role="status">
            Para guardar cambios, ejecuta una vez el archivo{" "}
            <code>supabase/home_hero.sql</code> en el SQL Editor de Supabase.
          </p>
        ) : null}

        {!newsReady ? (
          <p className="pnl-alert" role="status">
            Para editar los banners de Novedades, ejecuta una vez el archivo{" "}
            <code>supabase/news_banners.sql</code> en el SQL Editor de Supabase.
          </p>
        ) : null}

        {!videosReady ? (
          <p className="pnl-alert" role="status">
            Para editar los vídeos exclusivos, ejecuta una vez el archivo{" "}
            <code>supabase/exclusive_videos.sql</code> en el SQL Editor de
            Supabase.
          </p>
        ) : null}

        {!booksStorageReady ? (
          <p className="pnl-alert" role="status">
            Para editar los libros, ejecuta una vez el archivo{" "}
            <code>supabase/landside_books.sql</code> en el SQL Editor de
            Supabase.
          </p>
        ) : null}

        {!promosReady ? (
          <p className="pnl-alert" role="status">
            Para configurar las promociones, ejecuta una vez el archivo{" "}
            <code>supabase/promotions.sql</code> en el SQL Editor de Supabase.
          </p>
        ) : null}

        <PanelSavingOverlay />
        <PanelHome
          revision={revision}
          youtubeUrl={youtubeUrl}
          bannerHref={bannerHref}
          hasVideoFile={hasVideoFile}
          news={news}
          videos={videos}
          books={books}
          promos={promos}
          resources={resources}
          resourcesReady={resourcesReady}
          settings={settings}
          mediaVersions={mediaVersions}
          settingsReady={settingsReady}
          mediaReady={mediaReady}
        />
      </main>
    </div>
  );
}

export default function PanelPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense fallback={<PanelFallback />}>
      <PanelScreen searchParams={searchParams} />
    </Suspense>
  );
}
