-- Daimon schema
-- Run this once in Supabase: Project → SQL Editor → New query → paste → Run

create extension if not exists "pgcrypto";

-- ARTICLES ------------------------------------------------------------
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  dek text,
  author text not null,
  cover_image_url text,
  body text not null,
  tags text[],
  featured boolean not null default false,
  published_at timestamptz not null default now()
);

-- SNIPPETS ------------------------------------------------------------
create table if not exists snippets (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  body text not null,
  published_at timestamptz not null default now()
);

-- SPOTLIGHTS ------------------------------------------------------------
create table if not exists spotlights (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  role text,
  photo_url text,
  intro text,
  body text not null,
  author text not null,
  published_at timestamptz not null default now()
);

-- RESOURCES ------------------------------------------------------------
create table if not exists resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('podcast', 'video', 'article')),
  url text not null,
  source text,
  thumbnail_url text,
  description text,
  added_by text,
  published_at timestamptz not null default now()
);

-- ROW LEVEL SECURITY -----------------------------------------------
-- The site only ever reads with the public anon key, so allow public
-- SELECT on all four tables. Writing happens from the Supabase dashboard
-- while logged in as the project owner, which bypasses RLS entirely.

alter table articles enable row level security;
alter table snippets enable row level security;
alter table spotlights enable row level security;
alter table resources enable row level security;

create policy "Public read access" on articles for select using (true);
create policy "Public read access" on snippets for select using (true);
create policy "Public read access" on spotlights for select using (true);
create policy "Public read access" on resources for select using (true);
