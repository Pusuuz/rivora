-- RIVORA Leads Table & Strict Row-Level Security
-- Ensures public `anon` clients can ONLY submit new leads (`status = 'new'`)
-- and can NEVER read, update, or delete existing customer leads.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  company text not null check (char_length(trim(company)) between 2 and 100),
  email text not null check (char_length(trim(email)) between 3 and 160),
  phone text check (phone is null or char_length(phone) <= 40),
  message text not null check (char_length(trim(message)) between 10 and 2500),
  status text not null default 'new' check (status in ('new', 'contacted', 'in_progress', 'completed')),
  consent_accepted boolean not null default true,
  created_at timestamptz not null default now()
);

-- Indexes for admin CRM sorting and status filtering
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

-- Enforce Row Level Security
alter table public.leads enable row level security;

-- Revoke broad default privileges and allow insert-only for `anon`
revoke all on table public.leads from anon;
revoke all on table public.leads from authenticated;

grant insert on table public.leads to anon;

drop policy if exists "Allow public lead submission" on public.leads;
create policy "Allow public lead submission"
  on public.leads
  for insert
  to anon
  with check (
    status = 'new'
    and consent_accepted = true
    and char_length(trim(name)) between 2 and 100
    and char_length(trim(company)) between 2 and 100
    and char_length(trim(email)) between 3 and 160
    and char_length(trim(message)) between 10 and 2500
  );
