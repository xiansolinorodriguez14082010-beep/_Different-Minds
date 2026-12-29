-- Different Minds account/profile schema
-- Run this in Supabase SQL Editor only after reviewing the privacy and safeguarding plan.
-- This schema does NOT create chat messages, direct messages, uploads or moderation features.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9_]{3,24}$'),
  avatar text not null default '✦',
  preferred_language text not null default 'en' check (preferred_language in ('en','es','fr','hi','ar')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id text not null check (topic_id in ('adhd','autism','gifted','audhd')),
  created_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

alter table public.profiles enable row level security;
alter table public.favorites enable row level security;

-- Explicit table/sequence privileges; row-level policies below still limit each user to their own rows.
grant select, update on public.profiles to authenticated;
grant select, insert, delete on public.favorites to authenticated;
grant usage, select on sequence public.favorites_id_seq to authenticated;

-- A user can only read or change their own profile.
drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- A user can only read, add or remove their own favorites.
drop policy if exists "Users can read their own favorites" on public.favorites;
create policy "Users can read their own favorites" on public.favorites
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can add their own favorites" on public.favorites;
create policy "Users can add their own favorites" on public.favorites
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own favorites" on public.favorites;
create policy "Users can delete their own favorites" on public.favorites
  for delete to authenticated using (auth.uid() = user_id);

-- Create a profile automatically after email sign-up. If a chosen username is taken,
-- a generated, non-identifying username is used instead.
create or replace function public.handle_new_dm_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  candidate text;
  inserted_count integer;
begin
  candidate := nullif(trim(coalesce(new.raw_user_meta_data ->> 'username', '')), '');
  if candidate is null or candidate !~ '^[A-Za-z0-9_]{3,24}$' then
    candidate := 'mind_' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8);
  end if;

  loop
    insert into public.profiles (id, username, avatar)
    values (new.id, candidate, coalesce(nullif(new.raw_user_meta_data ->> 'avatar', ''), '✦'))
    on conflict (username) do nothing;
    get diagnostics inserted_count = row_count;
    exit when inserted_count = 1;
    candidate := 'mind_' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8);
  end loop;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_dm_profile on auth.users;
create trigger on_auth_user_created_dm_profile
after insert on auth.users
for each row execute procedure public.handle_new_dm_user();

create or replace function public.set_dm_profile_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists dm_profile_updated_at on public.profiles;
create trigger dm_profile_updated_at before update on public.profiles
for each row execute procedure public.set_dm_profile_updated_at();
