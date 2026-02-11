-- Tablas base para el recomendador: projects + typologies
-- Además crea una VIEW `typologies_view` para simplificar el API.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,          -- ej: MATERA
  slug text unique not null,
  name text not null,
  district text,
  delivery_year int,
  created_at timestamptz default now()
);

create table if not exists public.typologies (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,

  bedrooms int,
  bathrooms int,
  area_m2 numeric,
  price_usd numeric,

  parking_available boolean,
  storage_available boolean,
  near_park boolean,
  near_transport boolean,

  walkability_score numeric,  -- 0..1
  security_score numeric,     -- 0..1
  finishes_score numeric,     -- 0..1
  sunlight_score numeric,     -- 0..1

  created_at timestamptz default now()
);

create index if not exists typologies_project_idx on public.typologies(project_id);
create index if not exists typologies_price_idx on public.typologies(price_usd);
create index if not exists typologies_bedrooms_idx on public.typologies(bedrooms);

-- VIEW usada por /api/recommend
create or replace view public.typologies_view as
select
  t.id,
  t.project_id,
  p.code as project_code,
  p.name as project_name,
  p.district,
  p.delivery_year,
  t.bedrooms,
  t.bathrooms,
  t.area_m2,
  t.price_usd,
  t.parking_available,
  t.storage_available,
  t.near_park,
  t.near_transport,
  t.walkability_score,
  t.security_score,
  t.finishes_score,
  t.sunlight_score
from public.typologies t
join public.projects p on p.id = t.project_id;

-- RLS: lectura pública para view/tablas (opcional, según tu setup)
-- alter table public.projects enable row level security;
-- create policy "public read projects" on public.projects for select using (true);
-- alter table public.typologies enable row level security;
-- create policy "public read typologies" on public.typologies for select using (true);
