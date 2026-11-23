create table public.workshops (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) > 0),
  created_at timestamptz not null default now()
);

create table public.workshop_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  workshop_id uuid not null references public.workshops (id),
  created_at timestamptz not null default now()
);

create function public.my_workshop_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select workshop_id from public.workshop_members where user_id = auth.uid()
$$;

revoke execute on function public.my_workshop_id() from public, anon;
grant execute on function public.my_workshop_id() to authenticated;

alter table public.workshops enable row level security;
alter table public.workshop_members enable row level security;

grant select on public.workshops to authenticated;
grant select on public.workshop_members to authenticated;

create policy "workshops_select_member"
  on public.workshops for select to authenticated
  using (id = public.my_workshop_id());

create policy "workshop_members_select_own"
  on public.workshop_members for select to authenticated
  using (user_id = auth.uid());

alter table public.vehicles add column workshop_id uuid references public.workshops (id);

with pruebas as (
  insert into public.workshops (name) values ('Pruebas') returning id
), members as (
  insert into public.workshop_members (user_id, workshop_id)
  select u.id, p.id from auth.users u cross join pruebas p
  returning 1
)
update public.vehicles set workshop_id = (select id from pruebas);

alter table public.vehicles
  alter column workshop_id set not null,
  alter column workshop_id set default public.my_workshop_id(),
  drop constraint vehicles_plate_key,
  add constraint vehicles_workshop_plate_key unique (workshop_id, plate);

drop policy "vehicles_select_authenticated" on public.vehicles;
drop policy "vehicles_insert_authenticated" on public.vehicles;
drop policy "vehicles_update_authenticated" on public.vehicles;

create policy "vehicles_select_workshop"
  on public.vehicles for select to authenticated
  using (workshop_id = public.my_workshop_id());

create policy "vehicles_insert_workshop"
  on public.vehicles for insert to authenticated
  with check (workshop_id = public.my_workshop_id());

create policy "vehicles_update_workshop"
  on public.vehicles for update to authenticated
  using (workshop_id = public.my_workshop_id())
  with check (workshop_id = public.my_workshop_id());

drop policy "mileage_readings_select_authenticated" on public.mileage_readings;
drop policy "mileage_readings_insert_authenticated" on public.mileage_readings;
drop policy "mileage_readings_delete_authenticated" on public.mileage_readings;

create policy "mileage_readings_select_workshop"
  on public.mileage_readings for select to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "mileage_readings_insert_workshop"
  on public.mileage_readings for insert to authenticated
  with check (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "mileage_readings_delete_workshop"
  on public.mileage_readings for delete to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

drop policy "maintenance_records_select_authenticated" on public.maintenance_records;
drop policy "maintenance_records_insert_authenticated" on public.maintenance_records;
drop policy "maintenance_records_update_authenticated" on public.maintenance_records;
drop policy "maintenance_records_delete_authenticated" on public.maintenance_records;

create policy "maintenance_records_select_workshop"
  on public.maintenance_records for select to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "maintenance_records_insert_workshop"
  on public.maintenance_records for insert to authenticated
  with check (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "maintenance_records_update_workshop"
  on public.maintenance_records for update to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()))
  with check (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "maintenance_records_delete_workshop"
  on public.maintenance_records for delete to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

drop policy "vehicle_service_intervals_select_authenticated" on public.vehicle_service_intervals;
drop policy "vehicle_service_intervals_insert_authenticated" on public.vehicle_service_intervals;
drop policy "vehicle_service_intervals_update_authenticated" on public.vehicle_service_intervals;
drop policy "vehicle_service_intervals_delete_authenticated" on public.vehicle_service_intervals;

create policy "vehicle_service_intervals_select_workshop"
  on public.vehicle_service_intervals for select to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "vehicle_service_intervals_insert_workshop"
  on public.vehicle_service_intervals for insert to authenticated
  with check (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "vehicle_service_intervals_update_workshop"
  on public.vehicle_service_intervals for update to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()))
  with check (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));

create policy "vehicle_service_intervals_delete_workshop"
  on public.vehicle_service_intervals for delete to authenticated
  using (vehicle_id in (select id from public.vehicles where workshop_id = public.my_workshop_id()));
