-- Karyo OS initial schema

create table roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text not null default ''
);

create table permissions (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text not null default ''
);

create table role_permissions (
  role_id uuid not null references roles(id) on delete cascade,
  permission_id uuid not null references permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table battalions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null
);

create table users (
  id uuid primary key default gen_random_uuid(),
  nrp text not null unique,
  name text not null,
  role text not null check (role in ('admin', 'guard', 'komandan', 'prajurit', 'user')),
  battalion_id uuid references battalions(id),
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table gate_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete restrict,
  type text not null check (type in ('IN', 'OUT')),
  timestamp timestamptz not null default now(),
  verified_by uuid not null references users(id) on delete restrict,
  status text not null default 'VERIFIED'
);

create table activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  action text not null,
  entity text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

insert into roles (name, description) values
('admin', 'System administrator with full access'),
('guard', 'Gate guard with verification privileges'),
('komandan', 'Unit commander with oversight and approval capabilities'),
('prajurit', 'Personnel with standard user access'),
('user', 'General user role');

insert into permissions (name, description) values
('manage_users', 'Create and list users'),
('manage_gate', 'Verify gate entry and exit'),
('view_logs', 'Read audit and gate logs');

insert into role_permissions (role_id, permission_id)
select r.id, p.id
from roles r cross join permissions p
where (r.name = 'admin') or (r.name = 'guard' and p.name in ('manage_gate', 'view_logs'));
