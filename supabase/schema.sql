-- Run this in the Supabase SQL editor when you're ready to connect the database.
create table if not exists public.leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  practice text not null,
  website text,
  city text,
  locations text not null,
  monthly_budget text not null,
  goals text[] not null default '{}',
  message text,
  source text not null default 'website',
  score int not null default 0,
  tier text not null default 'nurture',
  status text not null default 'new'
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_tier_idx on public.leads (tier);

-- Lock the table down: only the server (service role key) can write/read.
alter table public.leads enable row level security;
