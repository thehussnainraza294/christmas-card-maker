-- Run once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists usage_counters (
  key text primary key,
  hits int not null default 0,
  expires_at timestamptz not null
);
alter table usage_counters enable row level security; -- no policies: the public API cannot read or write it

create or replace function incr_counter(k text, ttl int, delta int default 1)
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  insert into usage_counters(key, hits, expires_at)
  values (k, greatest(delta, 0), now() + make_interval(secs => ttl))
  on conflict (key) do update set
    hits = case when usage_counters.expires_at < now() then greatest(delta, 0)
                else greatest(usage_counters.hits + delta, 0) end,
    expires_at = case when usage_counters.expires_at < now() or delta > 0
                      then now() + make_interval(secs => ttl) else usage_counters.expires_at end
  returning hits into n;
  return n;
end $$;

create or replace function get_counter(k text)
returns int language sql security definer set search_path = public as $$
  select coalesce((select hits from usage_counters where key = k and expires_at > now()), 0)
$$;

revoke all on function incr_counter(text, int, int) from public, anon, authenticated;
revoke all on function get_counter(text) from public, anon, authenticated;
grant execute on function incr_counter(text, int, int) to service_role;
grant execute on function get_counter(text) to service_role;
