-- ═════════════════════════════════════════════════════════════════════════
-- Asesor · Interfaces y Excel de ePRAC. La documentación oficial acepta Excel
-- (.xlsx / .xlsm). asesor/ingestar.mjs lee todas las hojas:
--   · las hojas que son especificación de una interfaz (guía de modelado de
--     interfaces: CAMPO / TIPO / TAMAÑO / VALORES…) quedan aquí, campo por
--     campo, cruzadas con la estructura REAL de su tabla en PROD y en QA
--     (instantánea de schema_watch) y con los riesgos que eso anticipa;
--   · las demás hojas, como datos (asesor_docs tipo «planilla»).
-- El asesor usa interfaces_spec con la herramienta validar_interfaz para decir,
-- ANTES de enviar, qué fallaría en QA y en producción. Todo SOLO ADMIN.
-- ═════════════════════════════════════════════════════════════════════════
create table if not exists public.interfaces_spec (
  id          text primary key,              -- CLIENTE:documento:hoja
  cliente     text,                          -- EPA, COFERSA, MAYOREO… (del nombre del archivo)
  interfaz    text not null,                 -- RECEPCIONESCABECERA, EXPEDICIONESDETALLE…
  tabla       text,                          -- NOMBRE TABLA de la especificación
  tabla_bd    text,                          -- tabla real encontrada (EFLOW_RECEPCIONESCABECERA)
  hoja        text not null,
  oculta      boolean not null default false, -- hoja oculta en el Excel (posible desuso)
  documento   text not null,                 -- nombre del Excel (sin extensión)
  archivo     text,
  direccion   text,                          -- ERP-WMS | WMS-ERP
  descripcion text,
  origen      text,                          -- contacto inicial (tablas del ERP de origen)
  notas       jsonb not null default '[]'::jsonb,
  campos      jsonb not null default '[]'::jsonb,  -- [{ campo, condicion, requerido, auto, tipo, tamano, valores, valor_interfaz, json, bd_origen, sap, … }]
  ambientes   jsonb not null default '{}'::jsonb,  -- { PROD: [{ instancia, base, tabla, columnas }], QA: [...] }
  hallazgos   jsonb not null default '[]'::jsonb,  -- [{ severidad, ambiente, bases, campo, tipo, detalle }]
  carga_id    uuid,
  carga_path  text,
  snapshot    text,                          -- fecha de la instantánea de las bases usada
  updated_at  timestamptz not null default now()
);
create index if not exists interfaces_spec_interfaz_idx on public.interfaces_spec (upper(interfaz));
alter table public.interfaces_spec enable row level security;
drop policy if exists interfaces_spec_admin on public.interfaces_spec;
create policy interfaces_spec_admin on public.interfaces_spec for all to authenticated
  using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

-- El job de la documentación ePRAC ahora también procesa Excel
update public.bpa_jobs set
  descripcion = 'Procesa los documentos que el admin carga en Asesor › Documentación oficial ePRAC (Word, PDF y Excel): extrae el texto, lo estructura con la plantilla de ePRAC, detecta tablas, pantallas y procesos, lee todas las hojas de los Excel (las especificaciones de interfaces se cruzan con la estructura real de QA y producción) y actualiza la base de conocimiento del asesor. Si no hay cargas pendientes, termina de inmediato.',
  limitaciones = to_jsonb(array['Corre en el equipo indicado, encendido y con sesión iniciada: una carga se procesa en la siguiente revisión del despachador (hasta 15 minutos).',
        'Los PDF necesitan pdftotext (Poppler) instalado en ese equipo; los PDF escaneados sin texto no se pueden leer.',
        'Excel: solo .xlsx y .xlsm (los .xls antiguos hay que guardarlos como .xlsx); un libro protegido con contraseña no se puede leer. Se leen hasta 20 000 filas por hoja.',
        'El cruce de interfaces con QA y producción usa la última instantánea de schema_watch: un cambio en las bases se refleja después de su siguiente corrida.',
        'La carpeta local de solicitudes (Desktop\\ar\\Eprac) se sigue leyendo en cada corrida: los documentos cargados se suman a ella.'])
where id = 'eprac_docs';
