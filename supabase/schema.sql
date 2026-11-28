-- StudyDesk schema: run this first in the Supabase SQL editor.

create table if not exists tracks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  image_url text,
  sort int not null default 0
);

create table if not exists modules (
  id uuid primary key default gen_random_uuid(),
  track_id uuid not null references tracks(id) on delete cascade,
  title text not null,
  sort int not null default 0
);

create table if not exists topics (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references modules(id) on delete cascade,
  title text not null,
  refs jsonb not null default '[]',
  sort int not null default 0
);

create table if not exists topic_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid not null references topics(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'studying', 'done')),
  source_name text,
  source_url text,
  refs jsonb not null default '[]',
  notes text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, topic_id)
);

alter table tracks enable row level security;
alter table modules enable row level security;
alter table topics enable row level security;
alter table topic_progress enable row level security;

create policy "tracks readable by signed-in users" on tracks for select to authenticated using (true);
create policy "modules readable by signed-in users" on modules for select to authenticated using (true);
create policy "topics readable by signed-in users" on topics for select to authenticated using (true);
create policy "progress visible to owner" on topic_progress for select to authenticated using (user_id = auth.uid());
create policy "progress insert by owner" on topic_progress for insert to authenticated with check (user_id = auth.uid());
create policy "progress update by owner" on topic_progress for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "progress delete by owner" on topic_progress for delete to authenticated using (user_id = auth.uid());

-- Table privileges for the API roles (required alongside the RLS policies).
grant usage on schema public to authenticated;
grant select on public.tracks to authenticated;
grant select on public.modules to authenticated;
grant select on public.topics to authenticated;
grant select, insert, update, delete on public.topic_progress to authenticated;
