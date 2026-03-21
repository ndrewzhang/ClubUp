-- ClubUp Database Schema
-- Run this in your Supabase SQL editor to initialize the database.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────
-- profiles
-- Extends Supabase auth.users. One row per user.
-- ─────────────────────────────────────────────
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique not null,
  display_name text,
  avatar_url  text,
  bio         text,
  home_course text,
  handicap    numeric(4,1),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- follows
-- ─────────────────────────────────────────────
create table if not exists follows (
  follower_id uuid not null references profiles(id) on delete cascade,
  following_id uuid not null references profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

-- ─────────────────────────────────────────────
-- entries
-- A user's logged round / course rating.
-- ─────────────────────────────────────────────
create table if not exists entries (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null references profiles(id) on delete cascade,
  course_id     text not null,        -- GolfCourseAPI course id
  course_name   text not null,
  course_location text,
  rating        numeric(3,1) not null check (rating >= 0 and rating <= 10),
  notes         text,
  vibes         text[] default '{}',  -- e.g. ['walkable','great_greens']
  played_at     date,
  score         int,                  -- gross score, optional
  list_position int,                  -- user's personal ranking order
  photo_url     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists entries_user_id_idx on entries(user_id);
create index if not exists entries_course_id_idx on entries(course_id);

-- ─────────────────────────────────────────────
-- rls policies
-- ─────────────────────────────────────────────
alter table profiles enable row level security;
alter table follows enable row level security;
alter table entries enable row level security;

-- profiles: anyone can read; only owner can update
create policy "profiles_select_all" on profiles for select using (true);
create policy "profiles_insert_own" on profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on profiles for update using (auth.uid() = id);

-- follows: anyone can read; only follower can insert/delete
create policy "follows_select_all" on follows for select using (true);
create policy "follows_insert_own" on follows for insert with check (auth.uid() = follower_id);
create policy "follows_delete_own" on follows for delete using (auth.uid() = follower_id);

-- entries: anyone can read; only owner can mutate
create policy "entries_select_all" on entries for select using (true);
create policy "entries_insert_own" on entries for insert with check (auth.uid() = user_id);
create policy "entries_update_own" on entries for update using (auth.uid() = user_id);
create policy "entries_delete_own" on entries for delete using (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- trigger: keep updated_at current
-- ─────────────────────────────────────────────
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on profiles
  for each row execute procedure set_updated_at();

create trigger entries_updated_at before update on entries
  for each row execute procedure set_updated_at();
