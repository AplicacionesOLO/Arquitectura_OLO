-- ═══════════════════════════════════════════════════════════════════════════
-- AppOLO (Desk + móvil) en el BPA
-- · Pestaña «appolo»: mismo acceso que cada rol ya tiene en «softland»
-- · Bucket PRIVADO appolo-manual: capturas del manual (pantallas reales, con
--   nombres tapados). Leen quienes tienen la pestaña; escribe solo admin.
-- ═══════════════════════════════════════════════════════════════════════════

insert into role_permissions (role_key, tab_id, access)
select role_key, 'appolo', access from role_permissions where tab_id = 'softland'
on conflict (role_key, tab_id) do nothing;

insert into storage.buckets (id, name, public)
values ('appolo-manual', 'appolo-manual', false)
on conflict (id) do update set public = false;

drop policy if exists appolo_manual_leer on storage.objects;
create policy appolo_manual_leer on storage.objects for select to authenticated
using (bucket_id = 'appolo-manual' and exists (
  select 1 from profiles p
  where p.id = auth.uid() and p.status = 'active'
    and (p.role = 'admin' or exists (
      select 1 from role_permissions rp
      where rp.role_key = p.role and rp.tab_id = 'appolo' and rp.access <> 'none'))));

drop policy if exists appolo_manual_admin on storage.objects;
create policy appolo_manual_admin on storage.objects for all to authenticated
using (bucket_id = 'appolo-manual' and current_user_role() = 'admin')
with check (bucket_id = 'appolo-manual' and current_user_role() = 'admin');
