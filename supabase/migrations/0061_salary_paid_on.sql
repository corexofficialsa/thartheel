-- Date each salary allocation was paid; also used as its ledger entry date.
alter table public.salary_allocations add column paid_on date;
-- Existing ones: take the date their ledger entry already has, else the 1st
-- of their period.
update public.salary_allocations s
set paid_on = coalesce(
  (select r.date from public.finance_records r where r.source = 'salary' and r.source_id = s.id limit 1),
  case when s.period ~ '^\d{4}-\d{2}$' then (s.period || '-01')::date end
);
