create extension if not exists pgcrypto;

create table if not exists public.firework_notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  approximate_area text not null,
  postcode_district text not null,
  event_date date not null,
  start_time time not null,
  end_time time not null,
  noise_level text not null check (noise_level in ('Low', 'Moderate', 'High')),
  notice_type text not null check (notice_type in ('Private garden', 'Public display', 'Event venue', 'Wedding / celebration')),
  notes text,
  latitude numeric,
  longitude numeric,
  location_fuzz_metres int default 500,
  verified boolean default false,
  status text default 'active' check (status in ('active', 'hidden', 'reported', 'expired')),
  created_at timestamptz default now()
);

create table if not exists public.notice_reports (
  id uuid primary key default gen_random_uuid(),
  notice_id uuid references public.firework_notices(id) on delete cascade,
  reason text not null,
  created_at timestamptz default now()
);

alter table public.firework_notices enable row level security;
alter table public.notice_reports enable row level security;

create policy "Anyone can read active notices"
on public.firework_notices for select
using (status = 'active');

create policy "Anyone can create anonymous notices"
on public.firework_notices for insert
with check (true);

create policy "Anyone can report notices"
on public.notice_reports for insert
with check (true);
