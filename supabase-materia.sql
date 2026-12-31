create table if not exists public.materia (
  id text primary key,
  codigo text not null unique,
  nombre text not null,
  estado text not null check (estado in ('en_curso', 'pendiente', 'entregado')),
  prioridad text check (prioridad in ('baja', 'media', 'alta')),
  progreso integer not null default 0 check (progreso between 0 and 100),
  proxima_entrega jsonb,
  calificacion text,
  enlaces jsonb,
  tags text[] not null default '{}'::text[],
  creado_en timestamptz not null default now()
);

alter table public.materia enable row level security;

grant usage on schema public to anon;
grant select on table public.materia to anon;

drop policy if exists "Lectura pública de materia" on public.materia;
create policy "Lectura pública de materia"
on public.materia
for select
to anon
using (true);

insert into public.materia (
  id,
  codigo,
  nombre,
  estado,
  prioridad,
  progreso,
  proxima_entrega,
  calificacion,
  enlaces,
  tags
) values (
  'pim',
  'PIm',
  'Programación Imperativa',
  'en_curso',
  'alta',
  65,
  '{
    "titulo": "Laboratorio 2",
    "fecha": "2026-12-28T23:59:00-03:00"
  }'::jsonb,
  null,
  '{
    "eva": "https://eva.fing.edu.uy/",
    "repo": "https://github.com/JuanAnRzRz/tablero-cursada"
  }'::jsonb,
  array['Pascal', 'fpc', 'Git']
);
