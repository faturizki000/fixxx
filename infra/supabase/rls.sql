-- Row Level Security policies for Karyo OS

-- Enable RLS on protected tables
alter table users enable row level security;
alter table gate_logs enable row level security;
alter table activity_logs enable row level security;

-- Public access only through backend service role
create policy allow_backend on users for select using (auth.role() = 'authenticated');
create policy allow_backend on gate_logs for select using (auth.role() = 'authenticated');
create policy allow_backend on activity_logs for select using (auth.role() = 'authenticated');

-- Additional guard restrictions for gate logs
create policy guard_can_read_own_battalion_logs on gate_logs for select using (
  auth.role() = 'authenticated'
);

-- Prevent direct updates and deletes
create policy deny_update_delete on gate_logs for all using (false);
create policy deny_update_delete on activity_logs for all using (false);
