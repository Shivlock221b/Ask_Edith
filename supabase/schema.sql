-- Run this once in Supabase Dashboard → SQL Editor.
create table if not exists public.edith_signups (
  email text primary key,
  source text not null default 'website',
  created_at timestamptz not null default now(),
  constraint edith_signups_email_not_blank check (length(trim(email)) > 3)
);

-- The public browser roles cannot read or write this table.
alter table public.edith_signups enable row level security;
revoke all on table public.edith_signups from anon, authenticated;
grant all on table public.edith_signups to service_role;

comment on table public.edith_signups is
  'Email addresses submitted through the EDITH build-in-public signup form.';

-- Website demo enquiries. Existing waitlist deployments can run just this block.
create table if not exists public.edith_demo_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (length(trim(name)) between 1 and 120),
  email text not null check (length(trim(email)) between 5 and 254),
  company text not null check (length(trim(company)) between 1 and 160),
  industry text not null default '' check (length(industry) <= 100),
  workforce text not null default '' check (length(workforce) <= 40),
  interest text not null default '' check (length(interest) <= 100),
  message text not null default '' check (length(message) <= 1500)
);

alter table public.edith_demo_requests enable row level security;
revoke all on table public.edith_demo_requests from public, anon, authenticated;
grant insert on table public.edith_demo_requests to service_role;
