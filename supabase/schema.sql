-- CrowdPin Supabase schema

create extension if not exists "uuid-ossp";

-- users
create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  anonymous_id text unique not null,
  nickname text not null,
  avatar text,
  emoji text,
  color text,
  battery_level integer,
  is_online boolean default true,
  created_at timestamptz default now()
);
create index if not exists idx_users_anonymous_id on users(anonymous_id);
create index if not exists idx_users_is_online on users(is_online);

-- venues
create table if not exists venues (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  venue_map jsonb,
  created_at timestamptz default now()
);
create index if not exists idx_venues_name on venues(name);

-- groups
create table if not exists groups (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  public_code text unique not null,
  venue_id uuid references venues(id) on delete set null,
  expires_at timestamptz not null default (now() + interval '12 hours'),
  is_active boolean default true,
  created_at timestamptz default now()
);
create index if not exists idx_groups_public_code on groups(public_code);
create index if not exists idx_groups_venue_id on groups(venue_id);
create index if not exists idx_groups_expires_at on groups(expires_at);

-- members
create table if not exists members (
  id uuid primary key default uuid_generate_v4(),
  group_id uuid not null references groups(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  joined_at timestamptz default now(),
  last_seen_at timestamptz default now(),
  role text default 'member' check (role in ('member', 'host')),
  is_host boolean default false
);
create unique index if not exists uniq_member_group_user on members(group_id, user_id);
create index if not exists idx_members_group_id on members(group_id);

-- saved positions
create table if not exists saved_positions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  group_id uuid references groups(id) on delete cascade,
  venue_id uuid references venues(id) on delete set null,
  position jsonb not null,
  landmark text,
  created_at timestamptz default now()
);
create index if not exists idx_saved_positions_user on saved_positions(user_id);
create index if not exists idx_saved_positions_group on saved_positions(group_id);

-- beacons
create table if not exists beacons (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  group_id uuid references groups(id) on delete cascade,
  beacon_type text not null,
  state jsonb,
  created_at timestamptz default now()
);
create index if not exists idx_beacons_group on beacons(group_id);

-- crowd density
create table if not exists crowd_density (
  id uuid primary key default uuid_generate_v4(),
  venue_id uuid references venues(id) on delete cascade,
  bucket text not null,
  density_level text not null check (density_level in ('easy', 'busy', 'blocked')),
  value numeric,
  updated_at timestamptz default now()
);
create index if not exists idx_crowd_density_venue on crowd_density(venue_id);

-- messages
create table if not exists messages (
  id uuid primary key default uuid_generate_v4(),
  group_id uuid references groups(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  content text not null,
  message_type text default 'update',
  metadata jsonb,
  created_at timestamptz default now()
);
create index if not exists idx_messages_group on messages(group_id);
create index if not exists idx_messages_created_at on messages(created_at desc);

-- navigation sessions
create table if not exists navigation_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  target_user_id uuid references users(id) on delete cascade,
  group_id uuid references groups(id) on delete cascade,
  venue_id uuid references venues(id) on delete set null,
  start_position jsonb,
  current_position jsonb,
  guidance_mode text default 'landmark',
  is_active boolean default true,
  last_update timestamptz default now(),
  created_at timestamptz default now()
);
create index if not exists idx_navigation_sessions_user on navigation_sessions(user_id);
create index if not exists idx_navigation_sessions_target on navigation_sessions(target_user_id);
create index if not exists idx_navigation_sessions_group on navigation_sessions(group_id);

do $$ begin
  alter publication supabase_realtime add table members, saved_positions, beacons, crowd_density, messages, navigation_sessions;
exception when duplicate_object then null;
end $$;

alter table users enable row level security;
alter table groups enable row level security;
alter table members enable row level security;
alter table saved_positions enable row level security;
alter table beacons enable row level security;
alter table crowd_density enable row level security;
alter table messages enable row level security;
alter table navigation_sessions enable row level security;

drop policy if exists "users read self" on users;
drop policy if exists "users update self" on users;
drop policy if exists "users insert self" on users;
drop policy if exists "members read own membership" on members;
drop policy if exists "members insert self" on members;
drop policy if exists "group members read group" on groups;
drop policy if exists "authenticated create group" on groups;
drop policy if exists "group members read positions" on saved_positions;
drop policy if exists "users write own positions" on saved_positions;
drop policy if exists "group members read beacons" on beacons;
drop policy if exists "users write own beacons" on beacons;
drop policy if exists "group members read messages" on messages;
drop policy if exists "group members write messages" on messages;
drop policy if exists "group members read crowd density" on crowd_density;
drop policy if exists "group members read navigation" on navigation_sessions;
drop policy if exists "users write own navigation" on navigation_sessions;
drop policy if exists "authenticated read venues" on venues;

-- users: read/update/insert self
create policy "users read self" on users for select using (id = auth.uid());
create policy "users update self" on users for update using (id = auth.uid());
create policy "users insert self" on users for insert with check (id = auth.uid());

-- members: read own membership, insert self into groups
create policy "members read own membership" on members for select using (user_id = auth.uid());
create policy "members insert self" on members for insert with check (user_id = auth.uid());

-- groups: read if member, any authenticated user can create
create policy "group members read group" on groups for select using (
  exists (select 1 from members m where m.group_id = groups.id and m.user_id = auth.uid())
);
create policy "authenticated create group" on groups for insert with check (auth.uid() is not null);

-- saved_positions: group members can read, users write own
create policy "group members read positions" on saved_positions for select using (
  exists (select 1 from members m where m.group_id = saved_positions.group_id and m.user_id = auth.uid())
);
create policy "users write own positions" on saved_positions for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- beacons: group members can read, users write own
create policy "group members read beacons" on beacons for select using (
  exists (select 1 from members m where m.group_id = beacons.group_id and m.user_id = auth.uid())
);
create policy "users write own beacons" on beacons for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- messages: group members can read and write
create policy "group members read messages" on messages for select using (
  exists (select 1 from members m where m.group_id = messages.group_id and m.user_id = auth.uid())
);
create policy "group members write messages" on messages for insert with check (
  user_id = auth.uid() and
  exists (select 1 from members m where m.group_id = messages.group_id and m.user_id = auth.uid())
);

-- crowd_density: any group member at that venue can read (read-only for clients)
create policy "group members read crowd density" on crowd_density for select using (
  exists (
    select 1 from members m
    join groups g on g.id = m.group_id
    where g.venue_id = crowd_density.venue_id and m.user_id = auth.uid()
  )
);

-- navigation_sessions: group members can read, users write own
create policy "group members read navigation" on navigation_sessions for select using (
  exists (select 1 from members m where m.group_id = navigation_sessions.group_id and m.user_id = auth.uid())
);
create policy "users write own navigation" on navigation_sessions for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- venues: any authenticated user can read
create policy "authenticated read venues" on venues for select using (auth.uid() is not null);
