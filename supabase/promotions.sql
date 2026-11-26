-- Panel / Promociones: avisos de entrada con imagen, título y descripción.
-- Varias filas: cada promoción es una tarjeta en el panel y, si hay más de una
-- activa, la home muestra una al azar.
-- Pega este archivo en el SQL Editor de Supabase y ejecútalo una vez.
-- Es idempotente: también sirve para actualizar instalaciones antiguas.

create table if not exists public.promotions (
  id integer primary key,
  enabled boolean not null default false,
  title text not null default '',
  description text not null default '',
  image_url text not null default '',
  content_type text,
  image bytea,
  confetti boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Instalaciones antiguas: añade la columna del confeti si no existe.
alter table public.promotions
  add column if not exists confetti boolean not null default false;

-- Quita la restricción antigua de fila única (id = 1) y deja que el id
-- se genere automáticamente para cada promoción nueva.
alter table public.promotions drop constraint if exists promotions_id_check;
alter table public.promotions alter column id drop default;
create sequence if not exists public.promotions_id_seq;
alter table public.promotions alter column id set default nextval('public.promotions_id_seq');
alter sequence public.promotions_id_seq owned by public.promotions.id;
select setval(
  'public.promotions_id_seq',
  (select coalesce(max(id), 1) from public.promotions)
);

alter table public.promotions enable row level security;

drop policy if exists "lectura publica de la promocion" on public.promotions;
create policy "lectura publica de la promocion"
on public.promotions
for select
to anon, authenticated
using (true);

grant select on public.promotions to anon, authenticated;
grant all on public.promotions to service_role;

-- Si la tabla está vacía, deja una promoción desactivada para empezar.
insert into public.promotions (enabled)
select false
where not exists (select 1 from public.promotions);
