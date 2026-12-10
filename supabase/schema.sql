create table if not exists public.looma_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null check(char_length(display_name) between 1 and 24),
 avatar text not null default '🌙',
 target_language text not null default 'fr',
 daily_goal integer not null default 10 check(daily_goal between 5 and 100),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.looma_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 xp integer not null default 0 check(xp>=0), gems integer not null default 100 check(gems>=0),
 streak integer not null default 0 check(streak>=0), completed_levels jsonb not null default '[]'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.looma_profiles enable row level security;
alter table public.looma_progress enable row level security;
revoke all on public.looma_profiles from anon;
revoke all on public.looma_progress from anon;
grant select,insert,update,delete on public.looma_profiles to authenticated;
grant select,insert,update,delete on public.looma_progress to authenticated;
drop policy if exists "Own Looma profile only" on public.looma_profiles;
create policy "Own Looma profile only" on public.looma_profiles for all to authenticated
 using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
drop policy if exists "Own Looma progress only" on public.looma_progress;
create policy "Own Looma progress only" on public.looma_progress for all to authenticated
 using((select auth.uid())=user_id) with check((select auth.uid())=user_id);