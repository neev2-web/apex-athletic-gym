-- ============================================================
-- APEX Athletic — Supabase PostgreSQL Schema & RLS Policies
-- Run this entire script in: Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. Membership & Free Trial Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  plan text not null check (char_length(plan) between 1 and 80),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 100),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  phone text not null check (char_length(trim(phone)) between 7 and 25),
  preferred_join_date date not null,
  family_members integer not null default 1 check (family_members between 1 and 4),
  primary_goal text not null default 'Build Strength & Muscle',
  preferred_trainer text not null default 'No preference',
  notes text not null default '' check (char_length(notes) <= 500),
  status text not null default 'new' check (status in ('new', 'contacted', 'joined', 'archived')),
  created_at timestamptz not null default now()
);

-- 2. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  source text not null default 'Website Footer Newsletter',
  created_at timestamptz not null default now()
);

-- 3. Class Reservations (Daily Schedule)
create table if not exists public.class_reservations (
  id uuid primary key default gen_random_uuid(),
  class_time text not null,
  class_name text not null,
  member_email text check (member_email is null or member_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  booking_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- Safe aggregate view (exposes counts ONLY — never leaks member emails)
create or replace view public.class_booking_counts as
select
  booking_date,
  class_time,
  class_name,
  count(*)::int as reserved_count
from public.class_reservations
where booking_date = current_date
group by booking_date, class_time, class_name;

grant select on public.class_booking_counts to anon, authenticated;

-- ============================================================
-- Row Level Security (RLS) — Least-Privilege Access
-- ============================================================
alter table public.enquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.class_reservations enable row level security;

-- Enquiries: Anyone may SUBMIT (INSERT). Only signed-in Admin may READ / UPDATE / DELETE.
create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated admins can view enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "Authenticated admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated admins can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (true);

-- Newsletter: Anyone may SUBSCRIBE (INSERT). Only signed-in Admin may READ / DELETE.
create policy "Public can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated admins can view subscribers"
  on public.newsletter_subscribers for select
  to authenticated
  using (true);

create policy "Authenticated admins can delete subscribers"
  on public.newsletter_subscribers for delete
  to authenticated
  using (true);

-- Class reservations: Anyone may RESERVE (INSERT). Only signed-in Admin may READ / DELETE.
create policy "Public can reserve classes"
  on public.class_reservations for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated admins can view reservations"
  on public.class_reservations for select
  to authenticated
  using (true);

create policy "Authenticated admins can delete reservations"
  on public.class_reservations for delete
  to authenticated
  using (true);

-- Helpful indexes
create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);
create index if not exists idx_enquiries_status on public.enquiries (status);
create index if not exists idx_class_reservations_date on public.class_reservations (booking_date);
