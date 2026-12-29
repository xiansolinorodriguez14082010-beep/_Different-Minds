-- Different Minds account/profile schema
-- Run this in Supabase SQL Editor only after reviewing the privacy and safeguarding plan.
-- Includes moderated room messages and reports. It does NOT create private messages or file uploads.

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
set search_path = ''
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

 
-- ---------------------------------------------------------------------------
-- Moderated community rooms
-- New posts are PRIVATE to their author until a trusted moderator approves them.
-- There are no direct messages, uploads, public profiles or anonymous posting.
-- ---------------------------------------------------------------------------

-- This list is writable only by the project owner in the Supabase dashboard.
-- Never grant moderator access to ordinary member accounts.
create table if not exists public.chat_moderators (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.chat_moderators enable row level security;
revoke all on public.chat_moderators from anon, authenticated;

-- Security-definer helper checks only whether the signed-in user is a moderator.
create or replace function public.is_dm_chat_moderator()
returns boolean
language sql
stable
security definer
set search_path = ''
as $
  select exists (
    select 1 from public.chat_moderators m where m.user_id = auth.uid()
  );
$;

revoke all on function public.is_dm_chat_moderator() from public, anon;
grant execute on function public.is_dm_chat_moderator() to authenticated;

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  room_id text not null check (room_id in ('audhd','adhd','autism','gifted','general')),
  language text not null default 'en' check (language in ('en','es','fr','hi','ar')),
  author_name text not null default 'Member',
  body text not null check (char_length(btrim(body)) between 1 and 700),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  moderated_at timestamptz,
  moderated_by uuid references auth.users(id) on delete set null
);

create index if not exists chat_messages_room_language_status_created_idx
  on public.chat_messages (room_id, language, status, created_at desc);
create index if not exists chat_messages_user_created_idx
  on public.chat_messages (user_id, created_at desc);

alter table public.chat_messages enable row level security;

revoke all on public.chat_messages from anon, authenticated;
grant select on public.chat_messages to authenticated;
grant insert (user_id, room_id, language, body) on public.chat_messages to authenticated;
grant update (status, moderated_at, moderated_by) on public.chat_messages to authenticated;

drop policy if exists "Read approved messages or own pending messages" on public.chat_messages;
create policy "Read approved messages or own pending messages" on public.chat_messages
  for select to authenticated
  using (
    status = 'approved'
    or (user_id = auth.uid() and status = 'pending')
    or public.is_dm_chat_moderator()
  );

drop policy if exists "Submit own pending messages" on public.chat_messages;
create policy "Submit own pending messages" on public.chat_messages
  for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending');

drop policy if exists "Moderators review messages" on public.chat_messages;
create policy "Moderators review messages" on public.chat_messages
  for update to authenticated
  using (public.is_dm_chat_moderator())
  with check (public.is_dm_chat_moderator());

-- Server-side author name, pending status and basic anti-spam checks.
-- Client requests cannot choose their displayed name or publish status.
create or replace function public.prepare_dm_chat_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_name text;
  recent_count integer;
begin
  if new.user_id is distinct from auth.uid() then
    raise exception 'You can only send messages from your own account.';
  end if;

  perform pg_advisory_xact_lock(hashtext(new.user_id::text));

  select p.username into profile_name
    from public.profiles p
    where p.id = new.user_id;

  new.author_name := coalesce(nullif(profile_name, ''), 'Member');
  new.status := 'pending';
  new.created_at := now();
  new.moderated_at := null;
  new.moderated_by := null;

  select count(*) into recent_count
    from public.chat_messages m
    where m.user_id = new.user_id
      and m.created_at > now() - interval '1 minute';

  if recent_count >= 3 then
    raise exception 'Please wait a moment before sending another message.';
  end if;

  if new.body ~* 'https?://|www\.' then
    raise exception 'Links are not allowed in community messages.';
  end if;

  if new.body ~* '[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}' then
    raise exception 'Email addresses are not allowed in community messages.';
  end if;

  return new;
end;
$$;

drop trigger if exists dm_chat_message_guard on public.chat_messages;
create trigger dm_chat_message_guard
  before insert on public.chat_messages
  for each row execute procedure public.prepare_dm_chat_message();

create table if not exists public.chat_reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.chat_messages(id) on delete cascade,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('personal_info','bullying','spam','other')),
  details text check (details is null or char_length(details) <= 400),
  review_status text not null default 'open' check (review_status in ('open','reviewed')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  unique (message_id, reporter_id)
);

create index if not exists chat_reports_status_created_idx
  on public.chat_reports (review_status, created_at desc);

alter table public.chat_reports enable row level security;

revoke all on public.chat_reports from anon, authenticated;
grant select on public.chat_reports to authenticated;
grant insert (message_id, reporter_id, reason, details) on public.chat_reports to authenticated;
grant update (review_status, reviewed_at, reviewed_by) on public.chat_reports to authenticated;

drop policy if exists "Read own reports or all reports as moderator" on public.chat_reports;
create policy "Read own reports or all reports as moderator" on public.chat_reports
  for select to authenticated
  using (reporter_id = auth.uid() or public.is_dm_chat_moderator());

drop policy if exists "Report another member message" on public.chat_reports;
create policy "Report another member message" on public.chat_reports
  for insert to authenticated
  with check (
    reporter_id = auth.uid()
    and exists (
      select 1
      from public.chat_messages m
      where m.id = message_id
        and m.status = 'approved'
        and m.user_id <> auth.uid()
    )
  );

drop policy if exists "Moderators review reports" on public.chat_reports;
create policy "Moderators review reports" on public.chat_reports
  for update to authenticated
  using (public.is_dm_chat_moderator())
  with check (public.is_dm_chat_moderator());
