-- Finance enhancements requested by the finance team.

-- 1. Students can be approved (and so log in) before the registration fee is
--    paid. The unpaid registration invoice stays as an amount receivable.
create or replace function public.approve_profile(p_profile_id uuid)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_active_role('admin') then
    raise exception 'not authorized';
  end if;

  update public.profiles set status = 'active', updated_at = now()
  where id = p_profile_id and status = 'pending';

  insert into public.audit_log (actor_id, action, target_table, target_id)
  values (auth.uid(), 'approve_profile', 'profiles', p_profile_id);
end;
$$;
revoke execute on function public.approve_profile(uuid) from public, anon;

-- 2. Journal details: an automatic unique reference (JV-2026-00001), who
--    entered it (from the finance team's list), and where it came from, so
--    fee payments and salaries link back to their source row.
create sequence if not exists public.finance_journal_seq;
alter table public.finance_records
  add column reference text,
  add column entered_by text check (char_length(entered_by) <= 60),
  add column source text not null default 'manual' check (source in ('manual', 'fee_payment', 'salary')),
  add column source_id uuid;

-- Existing entries get references in the order they were made.
update public.finance_records r
set reference = 'JV-' || to_char(r.created_at, 'YYYY') || '-' || lpad(n.seq::text, 5, '0')
from (select id, row_number() over (order by created_at, id) as seq from public.finance_records) n
where n.id = r.id;
select setval('public.finance_journal_seq', greatest((select count(*) from public.finance_records), 1),
              (select count(*) from public.finance_records) > 0);

alter table public.finance_records
  alter column reference set default ('JV-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.finance_journal_seq')::text, 5, '0')),
  alter column reference set not null,
  add constraint finance_records_reference_key unique (reference);
create index if not exists finance_records_source_idx on public.finance_records (source, source_id);

-- Earlier fee payments were already recorded as income by the app.
update public.finance_records
set source = 'fee_payment'
where source = 'manual' and type = 'income' and category in ('Tuition fee', 'Registration fee');

-- 3. Finance Audit: read-only access to what the summary shows (ledger and
--    fee invoices, for the amount receivable). No write policies.
create policy finance_records_select_audit on public.finance_records for select
  using (public.is_active_role('finance_audit'));
create policy fee_invoices_select_audit on public.fee_invoices for select
  using (public.is_active_role('finance_audit'));
