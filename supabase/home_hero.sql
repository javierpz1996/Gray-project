-- Panel /panel — medios del hero de la home.
-- Pega este archivo en el SQL Editor de Supabase y ejecútalo una vez.

create table if not exists public.home_hero (
  slot text primary key,
  content_type text not null,
  image bytea not null,
  updated_at timestamptz not null default now()
);

alter table public.home_hero enable row level security;

drop policy if exists "lectura publica del hero de la home" on public.home_hero;

create policy "lectura publica del hero de la home"
on public.home_hero
for select
to anon, authenticated
using (true);

grant select on public.home_hero to anon, authenticated;

create table if not exists public.home_hero_config (
  id int primary key default 1 check (id = 1),
  video_youtube text not null default '',
  banner_href text not null default '',
  updated_at timestamptz not null default now()
);

-- Migración para instalaciones que ya tenían la tabla sin el enlace del banner.
alter table public.home_hero_config
  add column if not exists banner_href text not null default '';

alter table public.home_hero_config enable row level security;

drop policy if exists "lectura publica de la config del hero" on public.home_hero_config;

create policy "lectura publica de la config del hero"
on public.home_hero_config
for select
to anon, authenticated
using (true);

grant select on public.home_hero_config to anon, authenticated;

insert into public.home_hero_config (id, video_youtube, banner_href)
values (1, '', '')
on conflict (id) do nothing;
