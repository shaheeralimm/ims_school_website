create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 160),
  body text not null check (char_length(btrim(body)) between 1 and 5000),
  category text not null check (category in ('news', 'holiday', 'circular')),
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (published = (published_at is not null))
);

create index notifications_published_date on public.notifications (published_at desc, id)
  where published;

create function public.set_notice_timestamps()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := clock_timestamp();

  if tg_op = 'UPDATE' then
    new.created_at := old.created_at;
    if new.published and old.published then
      new.published_at := old.published_at;
      return new;
    end if;
  else
    new.created_at := new.updated_at;
  end if;

  new.published_at := case when new.published then new.updated_at else null end;
  return new;
end;
$$;

create trigger set_notice_timestamps
before insert or update on public.notifications
for each row execute function public.set_notice_timestamps();

alter table public.admins enable row level security;
alter table public.notifications enable row level security;

revoke all on public.admins, public.notifications from public, anon, authenticated;
grant select on public.admins to authenticated;
grant select on public.notifications to anon, authenticated;
grant insert, update, delete on public.notifications to authenticated;

create policy "Staff can read their own membership"
  on public.admins for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Anyone can read published notices"
  on public.notifications for select to anon, authenticated
  using (published);

create policy "Staff can manage notices"
  on public.notifications for all to authenticated
  using (exists (select 1 from public.admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where user_id = (select auth.uid())));
