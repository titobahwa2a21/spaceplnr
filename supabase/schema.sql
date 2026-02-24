-- SpacePlnr core schema
create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role text not null check (role in ('space_owner', 'supplier')),
  display_name text not null,
  space_type text,
  area_m2 numeric,
  styles text[] not null default '{}',
  services_needed text[] not null default '{}',
  description text,
  budget_range text,
  verification_status text not null default 'none' check (verification_status in ('none', 'pending', 'verified')),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  phase text not null default 'intake',
  target_budget text,
  floor_plan_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.milestones (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null,
  due_date timestamptz not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.recommendations (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  subtitle text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  category text not null,
  title text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.milestones enable row level security;
alter table public.recommendations enable row level security;
alter table public.favorites enable row level security;

create policy "profiles read own" on public.profiles for select using (auth.uid() = user_id);
create policy "profiles upsert own" on public.profiles for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "projects owner access" on public.projects for all using (
  owner_id in (select id from public.profiles where user_id = auth.uid())
) with check (
  owner_id in (select id from public.profiles where user_id = auth.uid())
);

create policy "milestones owner access" on public.milestones for all using (
  project_id in (
    select p.id from public.projects p
    join public.profiles pr on pr.id = p.owner_id
    where pr.user_id = auth.uid()
  )
) with check (
  project_id in (
    select p.id from public.projects p
    join public.profiles pr on pr.id = p.owner_id
    where pr.user_id = auth.uid()
  )
);

create policy "recommendations own" on public.recommendations for all using (
  profile_id in (select id from public.profiles where user_id = auth.uid())
) with check (
  profile_id in (select id from public.profiles where user_id = auth.uid())
);

create policy "favorites own" on public.favorites for all using (
  profile_id in (select id from public.profiles where user_id = auth.uid())
) with check (
  profile_id in (select id from public.profiles where user_id = auth.uid())
);
