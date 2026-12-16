create table if not exists public.user_boards (
  user_id uuid primary key references auth.users (id) on delete cascade,
  board jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.user_boards enable row level security;

create policy "Users can read their own board"
  on public.user_boards for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own board"
  on public.user_boards for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own board"
  on public.user_boards for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on public.user_boards to authenticated;
