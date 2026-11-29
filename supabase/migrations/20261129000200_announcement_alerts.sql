begin;

alter table public.notifications
  add column if not exists urgent boolean not null default false,
  add column if not exists expires_on date;

alter policy "Anyone can read published notices"
  on public.notifications
  using (published and (expires_on is null or expires_on >= (now() at time zone 'Asia/Kolkata')::date));

commit;
