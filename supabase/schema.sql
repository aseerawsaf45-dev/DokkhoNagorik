-- DokkhoNagorik: real accounts on Supabase.
-- Run this once in your Supabase project: Dashboard > SQL Editor > New query > paste > Run.
-- Safe to run again: it only creates what is missing and replaces the policies.

-- 1. Private state: everything one person has done (profile, roadmap progress, exams,
--    certificates, portfolio...). Only that person can read or write their row.
create table if not exists public.user_state (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Public profile: what anyone may see at /u/<handle> and /u/<handle>/cv.
--    No email, no ID documents. Readable by everyone, writable only by its owner.
create table if not exists public.public_profiles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  handle     text not null unique check (handle ~ '^[a-z0-9][a-z0-9-]{2,39}$'),
  name       text not null check (char_length(name) between 1 and 80),
  bundle     jsonb not null,
  points     integer not null default 0,
  track      text,
  updated_at timestamptz not null default now()
);
create index if not exists public_profiles_points_idx on public.public_profiles (points desc);

-- Keep payloads bounded so nobody can store huge blobs.
alter table public.user_state      drop constraint if exists user_state_size;
alter table public.user_state      add  constraint user_state_size      check (pg_column_size(data) < 1000000);
alter table public.public_profiles drop constraint if exists public_profiles_size;
alter table public.public_profiles add  constraint public_profiles_size check (pg_column_size(bundle) < 500000);

-- Let the website's API roles reach the tables (row-level security below still decides which rows).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.user_state to authenticated;
grant select on public.public_profiles to anon, authenticated;
grant insert, update, delete on public.public_profiles to authenticated;
revoke all on public.user_state from anon;

alter table public.user_state      enable row level security;
alter table public.public_profiles enable row level security;

drop policy if exists "own state: read"   on public.user_state;
drop policy if exists "own state: insert" on public.user_state;
drop policy if exists "own state: update" on public.user_state;
drop policy if exists "own state: delete" on public.user_state;
create policy "own state: read"   on public.user_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "own state: insert" on public.user_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own state: update" on public.user_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own state: delete" on public.user_state for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "profiles: anyone can read" on public.public_profiles;
drop policy if exists "profiles: owner insert"    on public.public_profiles;
drop policy if exists "profiles: owner update"    on public.public_profiles;
drop policy if exists "profiles: owner delete"    on public.public_profiles;
create policy "profiles: anyone can read" on public.public_profiles for select to anon, authenticated using (true);
-- Demo handles are reserved, so a real account can't pose as a demo person.
create policy "profiles: owner insert"    on public.public_profiles for insert to authenticated with check ((select auth.uid()) = user_id and handle not in ('learner','nafisa','rifat','earner','maliha','arif','business','organic','admin','tanvir-ahmed','sabbir-hossain'));
create policy "profiles: owner update"    on public.public_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id and handle not in ('learner','nafisa','rifat','earner','maliha','arif','business','organic','admin','tanvir-ahmed','sabbir-hossain'));
create policy "profiles: owner delete"    on public.public_profiles for delete to authenticated using ((select auth.uid()) = user_id);

-- Handles the demo accounts already use, so a real account can't take them.
create or replace function public.handle_is_free(h text) returns boolean
language sql stable security definer set search_path = public as $$
  select h ~ '^[a-z0-9][a-z0-9-]{2,39}$'
     and h not in ('learner','nafisa','rifat','earner','maliha','arif','business','organic','admin','tanvir-ahmed','sabbir-hossain')
     and not exists (select 1 from public.public_profiles where handle = h);
$$;
grant execute on function public.handle_is_free(text) to anon, authenticated;
