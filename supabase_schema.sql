-- Enable pgvector extension
create extension if not exists vector;

-- Clients table
create table if not exists public.clients (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text,
  phone text,
  business_name text not null,
  business_type text,
  status text default 'Lead',
  price_paid numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Bots table
create table if not exists public.bots (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  bot_type text not null, -- 'widget' or 'whatsapp'
  config_json jsonb default '{}'::jsonb,
  system_prompt text,
  widget_embed_code text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Conversations table
create table if not exists public.conversations (
  id uuid default gen_random_uuid() primary key,
  bot_id uuid references public.bots(id) on delete cascade not null,
  session_id text not null,
  phone_number text,
  messages_json jsonb default '[]'::jsonb,
  lead_captured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Leads table
create table if not exists public.leads (
  id uuid default gen_random_uuid() primary key,
  bot_id uuid references public.bots(id) on delete cascade,
  client_id uuid references public.clients(id) on delete cascade,
  name text,
  phone text,
  email text,
  source text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Documents table (for RAG)
create table if not exists public.documents (
  id uuid default gen_random_uuid() primary key,
  bot_id uuid references public.bots(id) on delete cascade,
  filename text not null,
  file_url text,
  chunk_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Chunks table (for vector search)
create table if not exists public.chunks (
  id uuid default gen_random_uuid() primary key,
  document_id uuid references public.documents(id) on delete cascade,
  content text not null,
  embedding vector(1536),
  metadata_json jsonb default '{}'::jsonb
);

-- Outreach table
create table if not exists public.outreach (
  id uuid default gen_random_uuid() primary key,
  prospect_name text not null,
  business_name text not null,
  platform text,
  dm_sent_at timestamp with time zone,
  status text default 'No Reply',
  notes text,
  follow_up_date timestamp with time zone
);

-- Payments table
create table if not exists public.payments (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  amount numeric not null,
  razorpay_id text,
  status text default 'pending',
  invoice_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Note: RLS policies should be added here
alter table public.clients enable row level security;
alter table public.bots enable row level security;
alter table public.conversations enable row level security;
alter table public.leads enable row level security;
alter table public.documents enable row level security;
alter table public.chunks enable row level security;
alter table public.outreach enable row level security;
alter table public.payments enable row level security;

-- Basic liberal policies for dev purposes (in production, use stricter policies)
create policy "Allow all on clients" on public.clients for all using (true);
create policy "Allow all on bots" on public.bots for all using (true);
create policy "Allow all on conversations" on public.conversations for all using (true);
create policy "Allow all on leads" on public.leads for all using (true);
create policy "Allow all on documents" on public.documents for all using (true);
create policy "Allow all on chunks" on public.chunks for all using (true);
create policy "Allow all on outreach" on public.outreach for all using (true);
create policy "Allow all on payments" on public.payments for all using (true);
