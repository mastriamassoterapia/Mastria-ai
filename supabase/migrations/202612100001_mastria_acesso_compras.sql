-- Mastria AI: estrutura inicial para vendas, acesso e conteúdo central.
-- Execute no SQL Editor do projeto Supabase antes de configurar os endpoints.
create extension if not exists pgcrypto;

create table if not exists public.mastria_orders (
  id uuid primary key default gen_random_uuid(),
  external_reference text not null unique,
  product_code text not null,
  buyer_name text not null,
  buyer_email text not null,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'BRL',
  status text not null default 'pending'
    check (status in ('pending','paid','canceled','expired','refunded')),
  asaas_checkout_id text unique,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mastria_entitlements (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.mastria_orders(id) on delete restrict,
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  product_code text not null,
  status text not null default 'pending'
    check (status in ('pending','active','suspended','revoked')),
  activated_at timestamptz,
  created_at timestamptz not null default now(),
  unique(order_id),
  unique(user_id, product_code)
);

create table if not exists public.mastria_webhook_events (
  event_id text primary key,
  event_type text not null,
  checkout_id text,
  payload jsonb not null,
  received_at timestamptz not null default now(),
  processed_at timestamptz
);

create table if not exists public.mastria_knowledge (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  content jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  version integer not null default 1,
  updated_at timestamptz not null default now()
);

create table if not exists public.mastria_student_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  record_type text not null,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists mastria_orders_email_idx on public.mastria_orders (lower(buyer_email));
create index if not exists mastria_entitlements_user_idx on public.mastria_entitlements (user_id, status);
create index if not exists mastria_student_records_user_idx on public.mastria_student_records (user_id, created_at desc);
create index if not exists mastria_knowledge_published_idx on public.mastria_knowledge (published, category);

alter table public.mastria_orders enable row level security;
alter table public.mastria_entitlements enable row level security;
alter table public.mastria_webhook_events enable row level security;
alter table public.mastria_knowledge enable row level security;
alter table public.mastria_student_records enable row level security;

-- Conteúdo publicado pode ser lido por usuários autenticados.
drop policy if exists "knowledge published authenticated read" on public.mastria_knowledge;
create policy "knowledge published authenticated read"
  on public.mastria_knowledge for select to authenticated
  using (published = true);

-- Cada aluno acessa somente os próprios registros e permissões.
drop policy if exists "student reads own entitlement" on public.mastria_entitlements;
create policy "student reads own entitlement"
  on public.mastria_entitlements for select to authenticated
  using (user_id = auth.uid() and status = 'active');

drop policy if exists "student reads own records" on public.mastria_student_records;
create policy "student reads own records"
  on public.mastria_student_records for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "student inserts own records" on public.mastria_student_records;
create policy "student inserts own records"
  on public.mastria_student_records for insert to authenticated
  with check (user_id = auth.uid());

-- Não há políticas públicas de escrita. Operações administrativas usam service role
-- exclusivamente em funções server-side, nunca no navegador.
