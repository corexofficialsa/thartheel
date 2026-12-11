-- Read-only finance role: sees the financial summary, changes nothing.
-- (A new enum value can't be used in the same transaction that adds it,
-- so it gets its own migration; 0057 grants its access.)
alter type public.user_role add value if not exists 'finance_audit';
