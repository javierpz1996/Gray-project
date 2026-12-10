-- Panel / Libros: portadas, fichas y páginas de detalle del carrusel LIBROS.
-- Pega este archivo en el SQL Editor de Supabase y ejecútalo una vez.
-- Es idempotente: se puede volver a ejecutar sin duplicar nada.

create table if not exists public.landside_books (
  id bigserial primary key,
  position integer not null default 0,
  slug text not null default '',
  title text not null default '',
  detail text not null default '',
  detail_title text not null default '',
  detail_subtitle text not null default '',
  image_url text not null default '',
  content_type text,
  image bytea,
  code text not null default '',
  note text not null default '',
  price integer not null default 0,
  discount integer,
  vertical boolean not null default true,
  topics jsonb not null default '[]'::jsonb,
  end_eyebrow text not null default '',
  end_title text not null default '',
  end_description text not null default '',
  end_topics jsonb not null default '[]'::jsonb,
  end_price_ars text not null default '',
  end_price_usd text not null default '',
  -- Planes de Whop (`plan_…`) ARS/USD en JSON para el checkout de la ficha.
  end_checkout_url text not null default '',
  end_buy_url_ars text not null default '',
  end_buy_url_usd text not null default '',
  updated_at timestamptz not null default now()
);

-- Migración para instalaciones que ya tenían la tabla.
alter table public.landside_books
  add column if not exists slug text not null default '';
alter table public.landside_books
  add column if not exists detail_title text not null default '';
alter table public.landside_books
  add column if not exists detail_subtitle text not null default '';
alter table public.landside_books
  add column if not exists end_eyebrow text not null default '';
alter table public.landside_books
  add column if not exists end_title text not null default '';
alter table public.landside_books
  add column if not exists end_description text not null default '';
alter table public.landside_books
  add column if not exists end_topics jsonb not null default '[]'::jsonb;
alter table public.landside_books
  add column if not exists end_price_ars text not null default '';
alter table public.landside_books
  add column if not exists end_price_usd text not null default '';
alter table public.landside_books
  add column if not exists end_checkout_url text not null default '';
alter table public.landside_books
  add column if not exists end_buy_url_ars text not null default '';
alter table public.landside_books
  add column if not exists end_buy_url_usd text not null default '';

create index if not exists landside_books_position_idx
  on public.landside_books (position);

-- URL de detalle de los libros que ya existían.
update public.landside_books
set slug = trim(both '-' from lower(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g')))
where (slug = '' or slug is null) and title <> '';

alter table public.landside_books enable row level security;

drop policy if exists "lectura publica de los libros" on public.landside_books;

create policy "lectura publica de los libros"
on public.landside_books
for select
to anon, authenticated
using (true);

grant select on public.landside_books to anon, authenticated;

-- El panel escribe con la clave secret del servidor, que no pasa por RLS.
grant all on public.landside_books to service_role;
grant usage, select on sequence public.landside_books_id_seq to service_role;

-- Multimedia del slide 1 y de las dos piezas destacadas.
create table if not exists public.book_media (
  id bigserial primary key,
  book_id bigint not null references public.landside_books(id) on delete cascade,
  slot text not null check (slot in ('gallery', 'feature1', 'feature2', 'topic', 'endImage')),
  position integer not null default 0,
  media_type text not null check (media_type in ('image', 'video')),
  url text not null default '',
  content_type text,
  bytes bytea,
  updated_at timestamptz not null default now()
);

-- Imágenes propias de cada tema (carrusel del slide 2).
alter table public.book_media
  add column if not exists topic_index integer not null default 0;

alter table public.book_media drop constraint if exists book_media_slot_check;
alter table public.book_media
  add constraint book_media_slot_check
  check (slot in ('gallery', 'feature1', 'feature2', 'topic', 'endImage'));

create index if not exists book_media_book_idx
  on public.book_media (book_id);

alter table public.book_media enable row level security;

drop policy if exists "lectura publica de la multimedia de libros" on public.book_media;

create policy "lectura publica de la multimedia de libros"
on public.book_media
for select
to anon, authenticated
using (true);

grant select on public.book_media to anon, authenticated;
grant all on public.book_media to service_role;
grant usage, select on sequence public.book_media_id_seq to service_role;

-- Punto de partida: los nueve libros que ya muestra el carrusel.
-- Solo se insertan si la tabla está vacía (no pisa lo que hayas configurado).
insert into public.landside_books
  (position, slug, title, detail, image_url, code, note, price, discount, vertical, topics)
select
  v.position,
  v.slug,
  v.title,
  'Aprende los principios esenciales del dibujo desde cero. Descubre cómo observar, construir formas, comprender las proporciones y dar volumen a tus ilustraciones. Una guía práctica para desarrollar tus habilidades y ganar confianza en cada trazo.',
  v.image_url,
  v.code,
  v.note,
  v.price,
  v.discount,
  v.vertical,
  '[
    {"title": "Introducción al dibujo", "subtitle": "", "from": 4, "to": 9},
    {"title": "Materiales y herramientas", "subtitle": "", "from": 10, "to": 17},
    {"title": "El lenguaje de las líneas", "subtitle": "", "from": 18, "to": 25},
    {"title": "Formas y construcción", "subtitle": "", "from": 26, "to": 35}
  ]'::jsonb
from (values
  (0, 'window-seat', 'Window Seat', '/media/diseno2/imagenes-diseno3/1.webp', 'LS 201', 'Gate 04. Boarding soon.', 985, null::integer, false),
  (1, 'carry-on', 'Carry-On', '/media/diseno2/imagenes-diseno3/3.webp', 'LS 203', 'One bag. No plans.', 680, 30, false),
  (2, 'red-eye', 'Red-Eye', '/media/diseno2/imagenes-diseno3/2.webp', 'LS 207', 'Landed 05:40. Still dreaming.', 365, null, true),
  (3, 'duty-free', 'Duty Free', '/media/diseno2/imagenes-diseno3/4.webp', 'LS 211', 'Last call at the gate.', 850, 20, true),
  (4, 'layover', 'Layover', '/media/diseno2/imagenes-diseno3/5.webp', 'LS 214', 'Three hours. Still waiting.', 395, null, true),
  (5, 'arrivals-hall', 'Arrivals Hall', '/media/diseno2/imagenes-diseno3/6.webp', 'LS 218', 'Someone is waiting.', 590, 15, true),
  (6, 'final-call', 'Final Call', '/media/diseno2/imagenes-diseno3/7.webp', 'LS 222', 'Doors closing now.', 500, null, false),
  (7, 'lost-luggage', 'Lost Luggage', '/media/diseno2/imagenes-diseno3/1.webp', 'LS 226', 'Left behind on belt 04.', 335, null, false),
  (8, 'home-time', 'Home Time', '/media/diseno2/imagenes-diseno3/2.webp', 'LS 230', 'Welcome home. Mind the gap.', 520, 10, true)
) as v(position, slug, title, image_url, code, note, price, discount, vertical)
where not exists (select 1 from public.landside_books);
