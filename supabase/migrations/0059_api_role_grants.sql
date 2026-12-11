-- Newer Supabase projects no longer grant the API roles access to tables,
-- sequences and functions created by migrations; older ones did by default.
-- Without these the site can't read anything (login fails with "invalid
-- credentials"). Row access is still decided by the RLS policies.
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
alter default privileges for role postgres in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges for role postgres in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges for role postgres in schema public grant execute on functions to anon, authenticated, service_role;

-- Functions: execute for the roles that had it before (functions locked down
-- in 0048/0049/0051 keep their revokes; this only restores the defaults).
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname in ('is_active_role', 'is_teacher_of_classroom', 'chat_link_for')
  loop
    execute format('grant execute on function %s to anon, authenticated, service_role', f.sig);
  end loop;
end $$;
