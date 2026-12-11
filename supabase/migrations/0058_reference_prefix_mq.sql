-- Journal references use the academy's prefix: MQ-2026-00001 (was JV-).
alter table public.finance_records
  alter column reference set default ('MQ-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.finance_journal_seq')::text, 5, '0'));
update public.finance_records set reference = 'MQ-' || substr(reference, 4) where reference like 'JV-%';
