-- Cole este script no SQL Editor do Supabase e clique em Run.
create table if not exists public.app_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.app_data enable row level security;

create policy "dono le os proprios dados" on public.app_data
  for select using (auth.uid() = user_id);
create policy "dono cria os proprios dados" on public.app_data
  for insert with check (auth.uid() = user_id);
create policy "dono atualiza os proprios dados" on public.app_data
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
