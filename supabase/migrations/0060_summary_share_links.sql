-- View-only financial summary link, no login: www.mirqath.com/summary/<token>.
-- The token is 32 random bytes (base64url). Only one link is active at a
-- time; finance/admin can replace it (old one stops working) or turn it off.
-- The public page checks the token with the service role; nobody else can
-- read this table.
create table public.summary_share_links (
  id uuid primary key default gen_random_uuid(),
  token text not null unique check (char_length(token) between 32 and 128),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
create unique index summary_share_links_one_active on public.summary_share_links ((true)) where revoked_at is null;

alter table public.summary_share_links enable row level security;
create policy summary_share_links_finance_admin on public.summary_share_links for all
  using (public.is_active_role('finance') or public.is_active_role('admin'))
  with check (public.is_active_role('finance') or public.is_active_role('admin'));

-- Explicit, since newer projects don't grant API roles by default (see 0059).
grant select, insert, update, delete on public.summary_share_links to authenticated, service_role;
