-- Panel / Videos exclusivos: carrusel de VIDEOS EXCLUSIVOS de la home.
-- Pega este archivo en el SQL Editor de Supabase y ejecútalo una vez.
-- Es idempotente: se puede volver a ejecutar sin duplicar nada.

create table if not exists public.exclusive_videos (
  id bigserial primary key,
  position integer not null default 0,
  poster_url text not null default '',
  poster_content_type text,
  poster bytea,
  video_url text not null default '',
  video_content_type text,
  video bytea,
  updated_at timestamptz not null default now()
);

create index if not exists exclusive_videos_position_idx
  on public.exclusive_videos (position);

alter table public.exclusive_videos enable row level security;

drop policy if exists "lectura publica de los videos" on public.exclusive_videos;

create policy "lectura publica de los videos"
on public.exclusive_videos
for select
to anon, authenticated
using (true);

grant select on public.exclusive_videos to anon, authenticated;

-- El panel escribe con la clave secret del servidor, que no pasa por RLS.
grant all on public.exclusive_videos to service_role;
grant usage, select on sequence public.exclusive_videos_id_seq to service_role;

-- Punto de partida: los tres pósters y el vídeo que ya usa el diseño.
-- Solo se insertan si la tabla está vacía (no pisa lo que hayas configurado).
insert into public.exclusive_videos (position, poster_url, video_url)
select v.position, v.poster_url, v.video_url
from (values
  (0, '/media/diseno2/imagenes-diseno3/4.webp', '/media/videos/muestra.mp4'),
  (1, '/media/diseno2/imagenes-diseno3/5.webp', '/media/videos/muestra.mp4'),
  (2, '/media/diseno2/imagenes-diseno3/6.webp', '/media/videos/muestra.mp4')
) as v(position, poster_url, video_url)
where not exists (select 1 from public.exclusive_videos);
