-- ViralThread AI Database Schema
-- Supabase SQL Setup

-- Enable Row Level Security
alter table if exists public.users enable row level security;

-- Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users on delete cascade primary key,
  email text not null unique,
  full_name text,
  avatar_url text,
  subscription_tier text default 'free' check (subscription_tier in ('free', 'pro', 'agency')),
  stripe_customer_id text,
  stripe_subscription_id text,
  threads_used_this_month integer default 0,
  threads_reset_date timestamp with time zone default now(),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Threads table
create table if not exists public.threads (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  topic text not null,
  platform text not null check (platform in ('twitter', 'moltbook', 'both')),
  tone text not null,
  thread_count integer not null,
  content text[] not null default '{}',
  hooks text[] not null default '{}',
  status text default 'draft' check (status in ('draft', 'scheduled', 'published', 'failed')),
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  analytics jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Templates table
create table if not exists public.templates (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete set null,
  name text not null,
  description text not null,
  category text not null,
  structure jsonb not null default '{}',
  is_public boolean default false,
  usage_count integer default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Scheduled posts table
create table if not exists public.scheduled_posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  thread_id uuid references public.threads(id) on delete cascade not null,
  platform text not null check (platform in ('twitter', 'moltbook', 'both')),
  scheduled_for timestamp with time zone not null,
  status text default 'pending' check (status in ('pending', 'processing', 'completed', 'failed')),
  error_message text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Analytics table (daily aggregated stats)
create table if not exists public.analytics (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  thread_id uuid references public.threads(id) on delete cascade,
  date date not null,
  platform text not null,
  impressions integer default 0,
  likes integer default 0,
  replies integer default 0,
  reposts integer default 0,
  clicks integer default 0,
  profile_visits integer default 0,
  new_followers integer default 0,
  created_at timestamp with time zone default now(),
  unique(user_id, thread_id, date, platform)
);

-- Indexes for performance
create index if not exists threads_user_id_idx on public.threads(user_id);
create index if not exists threads_status_idx on public.threads(status);
create index if not exists threads_scheduled_for_idx on public.threads(scheduled_for);
create index if not exists templates_user_id_idx on public.templates(user_id);
create index if not exists templates_is_public_idx on public.templates(is_public);
create index if not exists scheduled_posts_user_id_idx on public.scheduled_posts(user_id);
create index if not exists scheduled_posts_scheduled_for_idx on public.scheduled_posts(scheduled_for);
create index if not exists analytics_user_id_idx on public.analytics(user_id);
create index if not exists analytics_date_idx on public.analytics(date);

-- RLS Policies

-- Users: Users can read their own data
create policy "Users can view own data"
  on public.users for select
  using (auth.uid() = id);

-- Users: Users can update their own data
create policy "Users can update own data"
  on public.users for update
  using (auth.uid() = id);

-- Threads: Users can CRUD their own threads
create policy "Users can view own threads"
  on public.threads for select
  using (auth.uid() = user_id);

create policy "Users can insert own threads"
  on public.threads for insert
  with check (auth.uid() = user_id);

create policy "Users can update own threads"
  on public.threads for update
  using (auth.uid() = user_id);

create policy "Users can delete own threads"
  on public.threads for delete
  using (auth.uid() = user_id);

-- Templates: Users can view public templates and their own
create policy "Users can view public templates or own"
  on public.templates for select
  using (is_public = true or auth.uid() = user_id);

create policy "Users can insert own templates"
  on public.templates for insert
  with check (auth.uid() = user_id);

create policy "Users can update own templates"
  on public.templates for update
  using (auth.uid() = user_id);

create policy "Users can delete own templates"
  on public.templates for delete
  using (auth.uid() = user_id);

-- Scheduled posts: Users can CRUD their own
create policy "Users can view own scheduled posts"
  on public.scheduled_posts for select
  using (auth.uid() = user_id);

create policy "Users can insert own scheduled posts"
  on public.scheduled_posts for insert
  with check (auth.uid() = user_id);

create policy "Users can update own scheduled posts"
  on public.scheduled_posts for update
  using (auth.uid() = user_id);

create policy "Users can delete own scheduled posts"
  on public.scheduled_posts for delete
  using (auth.uid() = user_id);

-- Analytics: Users can view own analytics
create policy "Users can view own analytics"
  on public.analytics for select
  using (auth.uid() = user_id);

-- Functions

-- Function to handle user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user creation
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Function to reset monthly thread usage
create or replace function public.reset_monthly_thread_usage()
returns void as $$
begin
  update public.users
  set 
    threads_used_this_month = 0,
    threads_reset_date = now()
  where threads_reset_date < date_trunc('month', now());
end;
$$ language plpgsql security definer;

-- Function to increment thread usage
create or replace function public.increment_thread_usage(user_uuid uuid)
returns void as $$
begin
  update public.users
  set threads_used_this_month = threads_used_this_month + 1
  where id = user_uuid;
end;
$$ language plpgsql security definer;

-- Default templates (seed data)
insert into public.templates (name, description, category, structure, is_public, user_id)
values 
  (
    'The Contrarian Take',
    'Start with an unpopular opinion to spark debate',
    'controversy',
    '{
      "hook_template": "[Popular belief] is wrong. Here''s why:\\n\\n[Number] unpopular truths:",
      "body_template": "[Number]. [Contrarian point with brief explanation]\\n\\n[Number]. [Another angle]\\n\\n[Number]. [Final point]",
      "cta_template": "What did I miss? Drop your thoughts below."
    }'::jsonb,
    true,
    null
  ),
  (
    'The Step-by-Step Guide',
    'Clear, actionable tutorial format',
    'educational',
    '{
      "hook_template": "I spent [timeframe] mastering [skill].\\n\\nHere''s exactly how to [achieve result] in [timeframe]:",
      "body_template": "Step [Number]: [Action]\\n\\n[Explanation with example]\\n\\n---",
      "cta_template": "Save this thread for later. Your future self will thank you."
    }'::jsonb,
    true,
    null
  ),
  (
    'The Story Arc',
    'Personal story with lessons learned',
    'storytelling',
    '{
      "hook_template": "[Timeframe] ago, I was [struggling situation].\\n\\nToday, I [current achievement].\\n\\nHere''s my story:",
      "body_template": "[Scene setting - describe the struggle]\\n\\n[Turning point - what changed]\\n\\n[The process - key actions taken]",
      "cta_template": "What''s your story? Share below."
    }'::jsonb,
    true,
    null
  ),
  (
    'The Resource Thread',
    'Curated list of valuable tools/resources',
    'resources',
    '{
      "hook_template": "I''ve spent [$amount] testing [category] tools.\\n\\nHere are the [Number] best [tools] that actually work:",
      "body_template": "[Number]. [Tool Name]\\n[One-line description]\\n💰 [Price]\\n⭐ [Rating]/10\\n\\n",
      "cta_template": "Which one will you try first?"
    }'::jsonb,
    true,
    null
  ),
  (
    'The Myth Buster',
    'Debunk common misconceptions',
    'educational',
    '{
      "hook_template": "Stop believing these [Number] lies about [topic]:",
      "body_template": "❌ Myth: [Common misconception]\\n✅ Truth: [Reality with evidence]\\n\\n",
      "cta_template": "What other myths have you heard? Let me know below."
    }'::jsonb,
    true,
    null
  )
on conflict do nothing;
