create table if not exists public.estudiante (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique references auth.users(id) on delete cascade,
  nombre text not null,
  apellido text not null,
  email text not null unique,
  creado_en timestamptz not null default now()
);

alter table public.estudiante enable row level security;

drop policy if exists "Estudiante puede ver su perfil" on public.estudiante;
create policy "Estudiante puede ver su perfil"
on public.estudiante
for select
to authenticated
using ((select auth.uid()) = auth_id);

drop policy if exists "Estudiante puede actualizar su perfil" on public.estudiante;
create policy "Estudiante puede actualizar su perfil"
on public.estudiante
for update
to authenticated
using ((select auth.uid()) = auth_id)
with check ((select auth.uid()) = auth_id);

drop policy if exists "Estudiante puede crear su perfil" on public.estudiante;
create policy "Estudiante puede crear su perfil"
on public.estudiante
for insert
to authenticated
with check ((select auth.uid()) = auth_id);

grant select, insert, update on table public.estudiante to authenticated;
