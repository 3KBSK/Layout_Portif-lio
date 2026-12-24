-- Cole no SQL Editor do Supabase e clique em Run
create table public.portfolios (
  user_id uuid primary key references auth.users (id) on delete cascade,
  slug text unique not null check (slug ~ '^[a-z0-9-]{3,40}$'),
  dados jsonb not null check (pg_column_size(dados) < 2000000),
  updated_at timestamptz not null default now()
);

alter table public.portfolios enable row level security;

grant select on public.portfolios to anon, authenticated;
grant insert, update on public.portfolios to authenticated;

create policy "todos podem ver" on public.portfolios
  for select using (true);
create policy "dono cria" on public.portfolios
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "dono edita" on public.portfolios
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
