-- Run in Supabase SQL Editor. Create an Auth user for each owner, then add their UUID below.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('events','classes','schedules','grounds','products','services')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 2 and 120),
  description text not null default '',
  image_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(type, slug)
);

create index if not exists content_items_public_idx on public.content_items(type, status, created_at desc);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists content_items_updated_at on public.content_items;
create trigger content_items_updated_at before update on public.content_items for each row execute function public.set_updated_at();

alter table public.content_items enable row level security;
alter table public.admin_users enable row level security;
drop policy if exists "Published content is public" on public.content_items;
create policy "Published content is public" on public.content_items for select using (status = 'published');
drop policy if exists "Admins may read admin list" on public.admin_users;
create policy "Admins may read own admin record" on public.admin_users for select to authenticated using (auth.uid() = user_id);
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;
grant select on public.content_items to anon, authenticated;
revoke insert, update, delete, truncate, references, trigger on public.content_items from anon, authenticated;
-- Writes are exclusively performed by server routes using the service role after an admin_users check.

create table if not exists public.ground_reservations (
  id uuid primary key default gen_random_uuid(),
  ground_id uuid not null references public.content_items(id) on delete cascade,
  booking_date date not null,
  booking_time text not null,
  status text not null default 'pending' check (status in ('pending','confirmed','expired','cancelled')),
  expires_at timestamptz not null default (now() + interval '15 minutes'),
  created_at timestamptz not null default now()
);
grant all on public.admin_users, public.content_items, public.ground_reservations to service_role;

create unique index if not exists one_active_ground_slot on public.ground_reservations(ground_id, booking_date, booking_time) where status in ('pending','confirmed');
alter table public.ground_reservations enable row level security;
revoke all on public.ground_reservations from anon, authenticated;

create or replace function public.reserve_ground_slot(p_ground_id uuid, p_date date, p_time text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare new_id uuid;
begin
  if p_date < current_date or p_time not in ('6:00 AM','7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM') then
    raise exception 'Invalid booking details';
  end if;
  if not exists (select 1 from content_items where id = p_ground_id and type = 'grounds' and status = 'published') then
    raise exception 'Ground unavailable';
  end if;
  update ground_reservations set status = 'expired' where status = 'pending' and expires_at <= now();
  insert into ground_reservations(ground_id, booking_date, booking_time)
  values (p_ground_id, p_date, p_time) returning id into new_id;
  return jsonb_build_object('available', true, 'reservation_id', new_id);
exception when unique_violation then
  return jsonb_build_object('available', false);
end;
$$;
revoke all on function public.reserve_ground_slot(uuid,date,text) from public, anon, authenticated;
grant execute on function public.reserve_ground_slot(uuid,date,text) to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ggsports-media', 'ggsports-media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = excluded.allowed_mime_types;
