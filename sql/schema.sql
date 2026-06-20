-- The Kasserine Project — initial schema
--
-- Clerk ↔ Supabase integration (do this BEFORE relying on RLS):
--   1. Clerk Dashboard → Configure → Integrations → Supabase → Enable.
--      This adds the "role": "authenticated" claim to Clerk session tokens.
--   2. Supabase Dashboard → Authentication → Third-party auth → Add Clerk.
--      Paste your Clerk domain (e.g. https://your-app.clerk.accounts.dev).
--   3. Supabase verifies Clerk JWTs natively; use auth.jwt()->>'sub' for the
--      Clerk user id (text). Do NOT use auth.uid() — Clerk ids are not UUIDs.
--
-- Defense in depth:
--   • Browser/client queries use the anon key + Clerk JWT → RLS enforces access.
--   • API route handlers use SUPABASE_SERVICE_ROLE_KEY (bypasses RLS) and MUST
--     manually scope every query to the signed-in Clerk user. RLS is a safety net
--     for any direct client access, not a substitute for server-side scoping.
--
-- No RLS policy grants org admins access to message content.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  clerk_org_id text unique,
  name text,
  seat_limit int default 100,
  plan text default 'enterprise',
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text unique not null,
  org_id uuid references organizations (id),
  email text,
  role text default 'leader', -- 'leader' | 'org_admin'
  is_subscribed boolean default false,
  created_at timestamptz default now()
);

create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  user_id text not null, -- Clerk user id (JWT "sub" claim)
  title text default 'New session',
  created_at timestamptz default now(),
  last_active timestamptz default now()
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations (id) on delete cascade,
  role text check (role in ('user', 'assistant')) not null,
  content text not null,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security — conversations & messages only
-- ---------------------------------------------------------------------------

alter table conversations enable row level security;
alter table messages enable row level security;

-- Conversations: owner-only CRUD via Clerk sub claim
create policy "conversations_select_own"
  on conversations
  for select
  to authenticated
  using (user_id = (auth.jwt() ->> 'sub'));

create policy "conversations_insert_own"
  on conversations
  for insert
  to authenticated
  with check (user_id = (auth.jwt() ->> 'sub'));

create policy "conversations_update_own"
  on conversations
  for update
  to authenticated
  using (user_id = (auth.jwt() ->> 'sub'))
  with check (user_id = (auth.jwt() ->> 'sub'));

create policy "conversations_delete_own"
  on conversations
  for delete
  to authenticated
  using (user_id = (auth.jwt() ->> 'sub'));

-- Messages: accessible only when parent conversation belongs to the user
create policy "messages_select_own"
  on messages
  for select
  to authenticated
  using (
    exists (
      select 1
      from conversations c
      where c.id = messages.conversation_id
        and c.user_id = (auth.jwt() ->> 'sub')
    )
  );

create policy "messages_insert_own"
  on messages
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from conversations c
      where c.id = messages.conversation_id
        and c.user_id = (auth.jwt() ->> 'sub')
    )
  );

create policy "messages_update_own"
  on messages
  for update
  to authenticated
  using (
    exists (
      select 1
      from conversations c
      where c.id = messages.conversation_id
        and c.user_id = (auth.jwt() ->> 'sub')
    )
  )
  with check (
    exists (
      select 1
      from conversations c
      where c.id = messages.conversation_id
        and c.user_id = (auth.jwt() ->> 'sub')
    )
  );

create policy "messages_delete_own"
  on messages
  for delete
  to authenticated
  using (
    exists (
      select 1
      from conversations c
      where c.id = messages.conversation_id
        and c.user_id = (auth.jwt() ->> 'sub')
    )
  );
