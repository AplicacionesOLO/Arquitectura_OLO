-- ═════════════════════════════════════════════════════════════════════════
-- Asesor de pruebas funcionales y técnicas: la segunda vista del mismo asesor.
-- Consulta en vivo (SOLO LECTURA) las bases SQL Server de eFlow / eIntegra /
-- Torre de Control para decir si un envío (expedición, curvas, OC…) llegó y,
-- si no, qué pudo fallar. Las bases tienen IP privada: el asesor deja cada
-- consulta en bd_consultas y el PUENTE DE DATOS (puente/puente.js, en un equipo
-- de la red de OLO) la ejecuta y devuelve el resultado. Todo SOLO ADMIN.
-- ═════════════════════════════════════════════════════════════════════════

-- Cola de consultas a las bases (la Edge Function inserta y espera; el puente responde)
create table if not exists public.bd_consultas (
  id            bigserial primary key,
  plantilla     text not null check (plantilla in ('rastrear_documento','errores_recientes','consulta_sql','bases')),
  parametros    jsonb not null default '{}'::jsonb,
  estado        text not null default 'pendiente' check (estado in ('pendiente','ejecutando','listo','error','vencida')),
  resultado     jsonb,
  error         text,
  duracion_ms   int,
  equipo        text,                         -- equipo donde corrió el puente
  conversacion  text,                         -- conversación del asesor que la pidió
  pedida_por    uuid default auth.uid(),
  created_at    timestamptz not null default now(),
  iniciada_at   timestamptz,
  terminada_at  timestamptz
);
create index if not exists bd_consultas_pendientes_idx on public.bd_consultas (estado, id) where estado in ('pendiente','ejecutando');
create index if not exists bd_consultas_fecha_idx on public.bd_consultas (created_at desc);
alter table public.bd_consultas enable row level security;
drop policy if exists bd_consultas_admin on public.bd_consultas;
create policy bd_consultas_admin on public.bd_consultas for all to authenticated
  using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

-- Cada consulta del asesor recuerda con qué vista se hizo
alter table public.asesor_consultas add column if not exists modo text not null default 'cambios'
  check (modo in ('cambios','pruebas'));

-- El puente aparece en Monitor › Jobs con su latido (ultima_revision). No lo corre el
-- despachador como job: el despachador solo lo vuelve a levantar si dejó de latir.
insert into public.bpa_jobs (id, nombre, descripcion, tipo, motor, ubicacion, config, limitaciones, orden)
values ('puente_bd', 'Puente de datos (Asesor de pruebas)',
  'Proceso permanente en un equipo de la red de OLO: ejecuta en SOLO LECTURA las consultas que el Asesor de pruebas funcionales y técnicas hace a las bases de eFlow, eIntegra (EPA, COFERSA, MAYOREO) y Torre de Control, en producción y QA, y le devuelve el resultado. Late cada 20 s; si deja de latir, el despachador lo vuelve a levantar.',
  'Nativo Windows · proceso permanente', 'Node.js (sin IA) · mssql',
  '{"ruta":"C:\\GitHub\\Arquitectura_OLO\\puente","comando":"node puente/puente.js"}'::jsonb,
  '{"activo":true,"modelo":null,"frecuencia":null,"limite_mensual_usd":0}'::jsonb,
  to_jsonb(array['Corre en un equipo encendido, con sesión iniciada y dentro de la red de OLO (o con VPN): las bases tienen IP privada.',
        'Solo lectura: el usuario de integración es db_datareader; además el puente solo acepta sus plantillas o un SELECT validado (sin DML/DDL/EXEC), con máximo 200 filas, lectura sin bloqueos y 25 s de tiempo máximo.',
        'Si el equipo se apaga, el asesor de pruebas lo detecta (sin latido) y responde con lo que sabe sin consultar las bases; el despachador lo relanza en su siguiente revisión (máximo 15 minutos).']),
  5)
on conflict (id) do nothing;

-- Limpieza: las consultas a las bases se conservan 30 días
create or replace function public.bd_consultas_limpiar() returns void
language sql security definer set search_path = public as $$
  delete from public.bd_consultas where created_at < now() - interval '30 days';
$$;
