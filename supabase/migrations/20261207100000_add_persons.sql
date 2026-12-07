-- Guests register for their whole group: one pass admits `persons` people.
alter table public.entries
  add column if not exists persons smallint not null default 1
  check (persons between 1 and 20);

notify pgrst, 'reload schema';
