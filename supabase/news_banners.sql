-- Panel / Novedades: contenido editorial de los banners de la home.
-- Pega este archivo en el SQL Editor de Supabase y ejecútalo una vez.
-- Es idempotente: se puede volver a ejecutar sin duplicar nada.

create table if not exists public.news_banners (
  id bigserial primary key,
  position integer not null default 0,
  title text not null default '',
  subtitle text not null default '',
  href text not null default '',
  image_url text not null default '',
  content_type text,
  image bytea,
  updated_at timestamptz not null default now()
);

-- Migración para instalaciones que ya tenían la tabla sin URL de imagen.
alter table public.news_banners
  add column if not exists image_url text not null default '';

create index if not exists news_banners_position_idx
  on public.news_banners (position);

alter table public.news_banners enable row level security;

drop policy if exists "lectura publica de las novedades" on public.news_banners;

create policy "lectura publica de las novedades"
on public.news_banners
for select
to anon, authenticated
using (true);

grant select on public.news_banners to anon, authenticated;

-- El panel escribe con la clave secret del servidor, que no pasa por RLS.
grant all on public.news_banners to service_role;
grant usage, select on sequence public.news_banners_id_seq to service_role;

-- Banners de partida: los tres que ya usa el diseño, con sus imágenes del proyecto.
-- Solo se insertan si la tabla está vacía (no pisa lo que hayas configurado).
insert into public.news_banners (position, title, subtitle, href, image_url)
select v.position, v.title, v.subtitle, v.href, v.image_url
from (values
  (0, '', '', '', '/media/diseno2/imagenes-diseno3/1.webp'),
  (1, '', '', '', '/media/diseno2/imagenes-diseno3/3.webp'),
  (2, '', '', '', '/media/diseno2/imagenes-diseno3/4.webp')
) as v(position, title, subtitle, href, image_url)
where not exists (select 1 from public.news_banners);
