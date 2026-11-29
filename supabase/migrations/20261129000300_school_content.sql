begin;

create table if not exists public.school_about (
  id integer primary key default 1 check (id = 1),
  story text not null check (char_length(btrim(story)) between 1 and 3000),
  vision text not null check (char_length(btrim(vision)) between 1 and 1200),
  mission text not null check (char_length(btrim(mission)) between 1 and 1200),
  revision uuid not null default gen_random_uuid()
);

create table if not exists public.school_profiles (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('management', 'faculty')),
  faculty_group text,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  role text not null check (char_length(btrim(role)) between 1 and 120),
  qualification text not null default '' check (char_length(qualification) <= 180),
  bio text not null default '' check (char_length(bio) <= 1200),
  photo_url text check (char_length(photo_url) <= 2048 and photo_url like 'https://%'),
  display_order integer not null default 0 check (display_order between 0 and 9999),
  published boolean not null default false,
  revision uuid not null default gen_random_uuid(),
  check (
    (section = 'management' and faculty_group is null)
    or (section = 'faculty' and faculty_group is not null
      and faculty_group in ('leadership', 'middle-high', 'primary', 'support'))
  )
);

alter table public.school_about enable row level security;
alter table public.school_profiles enable row level security;

revoke all on public.school_about, public.school_profiles from public, anon, authenticated;
grant select on public.school_about, public.school_profiles to anon, authenticated;
grant insert, update on public.school_about, public.school_profiles to authenticated;

drop policy if exists "Anyone can read About" on public.school_about;
create policy "Anyone can read About"
  on public.school_about for select to anon, authenticated using (true);

drop policy if exists "Anyone can read published school profiles" on public.school_profiles;
create policy "Anyone can read published school profiles"
  on public.school_profiles for select to anon, authenticated using (published);

drop policy if exists "Staff can manage About" on public.school_about;
create policy "Staff can manage About"
  on public.school_about for all to authenticated
  using (exists (select 1 from public.admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where user_id = (select auth.uid())));

drop policy if exists "Staff can manage school profiles" on public.school_profiles;
create policy "Staff can manage school profiles"
  on public.school_profiles for all to authenticated
  using (exists (select 1 from public.admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where user_id = (select auth.uid())));

commit;
