-- Already applied to the live project on 2026-12-28. Safe to run again.
-- Stores booking requests. Visitors can send one; only admins can read them.
create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null default '' check (char_length(phone) <= 40),
  garment text not null default '' check (char_length(garment) <= 120),
  occasion text not null default '' check (char_length(occasion) <= 120),
  event_date date,
  message text not null default '' check (char_length(message) <= 3000),
  status text not null default 'new' check (status in ('new', 'contacted', 'done'))
);

alter table public.booking_requests enable row level security;

revoke all on public.booking_requests from anon, authenticated;
grant insert (name, email, phone, garment, occasion, event_date, message)
  on public.booking_requests to anon, authenticated;
grant select on public.booking_requests to authenticated;
grant update (status) on public.booking_requests to authenticated;

drop policy if exists "Anyone can send a booking request" on public.booking_requests;
create policy "Anyone can send a booking request" on public.booking_requests
  for insert to anon, authenticated with check (true);

drop policy if exists "Admins can read booking requests" on public.booking_requests;
create policy "Admins can read booking requests" on public.booking_requests
  for select to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

drop policy if exists "Admins can update booking requests" on public.booking_requests;
create policy "Admins can update booking requests" on public.booking_requests
  for update to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Allow videos as well as photos, up to 50 MB each.
update storage.buckets
set file_size_limit = 52428800,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm']
where id = 'rivaado-products';
