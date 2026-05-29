-- Waitlist signup table for the Oncovera landing page.
-- Anonymous users can INSERT (via the anon key + RLS); no other operations are allowed from the client.

create table waitlist (
  id uuid default gen_random_uuid() primary key,
  first_name text not null,
  email text not null unique,
  role text check (role in ('patient', 'family', 'medical_professional')) not null,
  created_at timestamp with time zone default now()
);

alter table waitlist enable row level security;

create policy "Allow anonymous inserts"
on waitlist for insert
to anon
with check (true);
