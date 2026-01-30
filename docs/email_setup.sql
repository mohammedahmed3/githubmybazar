create extension if not exists "pgcrypto";

create table if not exists public.email_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  email text not null,
  type text not null,
  status text not null default 'sent',
  error text,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.email_logs enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'admin'
  );
$$;

create policy "Admins can view email logs"
  on public.email_logs
  for select
  using (public.is_admin());

create policy "Service role can insert email logs"
  on public.email_logs
  for insert
  with check (true);
