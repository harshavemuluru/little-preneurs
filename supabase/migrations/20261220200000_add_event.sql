-- Keeps each event's guest list separate, so one phone number can hold a pass
-- for Littlepreneurs AND for K-Fest Asia. Safe to run more than once.
alter table public.entries add column if not exists event text;

-- Littlepreneurs Season 02 ended at 5 PM IST on 20 Dec 2026. Anything saved
-- after the site switched over that evening belongs to K-Fest Asia.
update public.entries
set event = case
  when created_at < '2026-12-20 20:00+05:30' then 'littlepreneurs-s2'
  else 'kfest-asia-2027'
end
where event is null;

alter table public.entries alter column event set not null;

drop index if exists public.entries_guest_number_key;
create unique index if not exists entries_event_guest_number_key
  on public.entries (event, number) where kind = 'guest';
create index if not exists entries_event_created_idx on public.entries (event, created_at desc);

notify pgrst, 'reload schema';
