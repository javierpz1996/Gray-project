-- Configuraciones editables del sitio (panel → Configuraciones).
-- Ejecutar una vez en el SQL Editor de Supabase.

create table if not exists public.site_settings (
  id integer primary key default 1,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint site_settings_single_row check (id = 1)
);

insert into public.site_settings (id, data)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

-- Imágenes editables: logos de marca, menú, fondos de secciones,
-- carrusel About y banners del footer.
-- Las claves usadas por la app:
--   logo-letters  (logo GRAYBY con letras)
--   logo-round    (logo redondo / emblema)
--   menu-1 … menu-6
--   bg-novedades, bg-videos, bg-libros, bg-about
--   about-1 … about-6
--   footer-1, footer-2
-- `key` es texto libre: los logos nuevos se crean como filas cuando se sube
-- la imagen desde el panel; no hace falta alterar ninguna columna.
create table if not exists public.site_media (
  key text primary key,
  content_type text not null,
  image bytea not null,
  updated_at timestamptz not null default now()
);

create index if not exists site_media_updated_at_idx
  on public.site_media (updated_at desc);

-- El acceso público pasa por /api/site-media/[key] con la service role.
alter table public.site_settings enable row level security;
alter table public.site_media enable row level security;
