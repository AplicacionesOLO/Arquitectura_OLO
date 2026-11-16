// ═══════════════════════════════════════════════════════════════════════════
// DATOS · AppOLO (generado por gen_appolo.mjs — no editar a mano)
// Áreas y módulos de AppOLO Desk y móvil, procesos de punta a punta,
// integraciones, permisos, roles, glosario, funciones del servidor y hallazgos.
// ═══════════════════════════════════════════════════════════════════════════
export const APPOLO = {
 "fuente": "Código de AppOLO Desk (rama feat/ops3d-snapshot) y AppOLO móvil (OLOso, rama feat/ots-gestion-movil, 9.3.5), Supabase del proyecto AppOLO y Firestore oloos-bd leídos en vivo (solo estructura), y el manual de uso 9.3.3 (13/11/2026). Mapeo del 16/11/2026.",
 "apps": {
  "desk": {
   "nombre": "AppOLO Desk (AppoloDesk)",
   "tecnologia": "Firebase (Auth, Firestore, Storage, Cloud Functions Node 20 us-central1); Supabase (cliente anónimo src/supabase.js + cliente autenticado despacho-dev src/services/supabaseDespachoDev.js); Supabase Edge Function ops-3d-snapshot; servicio bit2-api (Express) en red interna",
   "hosting": "Firebase Hosting, proyecto oloos-bd (.firebaserc), publica dist/ con rewrite ** -> /index.html",
   "version": "rama local feat/ops3d-snapshot por delante de main",
   "resumen": "Consola web interna multi-tenant para supervisión, administración y reportes de las operaciones logísticas OLO (CLIRO/El Coco en CR; San Diego/Michelena en VNZ). Concentra lo que no se hace en piso: reportes y métricas, administración de usuarios/permisos, catálogo de equipos y QR, mantenimiento programado, MRP Tarimas completo, horas extra (BIT2), visados con PDF, pesaje de tarimas y tableros en tiempo real de despacho. Incluye asistente (webhook n8n), centro de notificaciones, command palette Ctrl+K y accesos fijados."
  },
  "movil": {
   "nombre": "AppOLO",
   "tecnologia": "Expo / React Native (newArchEnabled), native-stack navigation (src/navigation/AppNavigator.js, sin tabs), Firebase JS SDK v12 (Auth/Firestore/Storage), Cloud Functions propias en functions/ (mismo proyecto oloos-bd), Supabase SRO (constants/supabaseSRO.js) y Supabase despacho-dev/MRP (services/supabaseDespachoDev.js), expo-camera, expo-notifications, expo-mail-composer",
   "hosting": "Distribución por EAS Build a tiendas (Android track internal en submit production; iOS store) y APK interno (perfil preview)",
   "version": "app.json expo.version 9.3.5 (package.json sigue en 1.0.0); android.versionCode 1 con appVersionSource remote (EAS gestiona el número de build)",
   "resumen": "App de piso para operadores, seguridad, recepción, despacho, mantenimiento y casetilla. Ejecuta los procesos operativos: aperturas con formulario/RS/RF, tareas de apertura desde reservas SRO, acciones de descarga y recepción (sincroniza estados SRO), (New)Despacho con fotos por tarima, chofer y boleta, validación de boletas en casetilla con QR y firma, checklist diario de equipos, terceros y gafetes, firma de visados, OTs (gestión completa desde 9.3.1), MRP insumos/BOM, lotes Cofersa y mensajería."
  }
 },
 "areas": [
  {
   "id": "plataforma",
   "nombre": "Plataforma (acceso, hub y navegación)",
   "descripcion": "Entrada común a ambas apps: login, selección de región/bodega, hub de áreas filtrado por permisos y herramientas transversales. Garantiza que cada usuario vea solo su tenant y sus módulos.",
   "modulos": [
    {
     "id": "login-region",
     "nombre": "Login y configuración de región/bodega",
     "plataforma": "ambas",
     "rutas_desk": [
      "/login",
      "/config-region"
     ],
     "pantallas_movil": [
      "AuthScreen (src/features/auth/screens/AuthScreen.js)",
      "ConfigRegionScreen (src/features/auth/screens/ConfigRegionScreen.js)"
     ],
     "que_hace": "Inicio de sesión con Firebase Auth (usuario resuelto vía colección usernames). Se carga profiles/{uid}; si no existe se fuerza el cierre de sesión. Si el perfil no tiene tenantId se envía a configurar región; la bodega activa se elige con BodegaSwitcher (Desk) o selector de bodega (móvil).",
     "roles_permisos": [
      "cualquier usuario con profiles/{uid}"
     ],
     "datos": {
      "firestore": [
       "profiles",
       "usernames",
       "org_tenants",
       "org_companies",
       "org_bodegas"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/auth/AuthProvider.jsx",
      "src/auth/RequireAuth.jsx",
      "src/pages/Login.jsx",
      "src/pages/ConfigRegionPage.jsx",
      "src/components/ui/BodegaSwitcher.jsx",
      "src/config/bodegas.js",
      "(móvil) src/utils/tenant.js",
      "(móvil) src/constants/bodegas.js"
     ],
     "manual": null
    },
    {
     "id": "hub-areas",
     "nombre": "Hub de áreas / Inicio",
     "plataforma": "ambas",
     "rutas_desk": [
      "/",
      "/areas",
      "/welcome"
     ],
     "pantallas_movil": [
      "StartScreen (src/features/home/screens/StartScreen.js)"
     ],
     "que_hace": "Desk: hub radial con grilla de módulos y franja de accesos fijados (localStorage appolo_pinned_modules), sidebar de áreas (AreasSidebar con getVisibleAreas), breadcrumbs y command palette Ctrl+K. Móvil: tarjetas por área según flags canSalud, canDespacho, canRecepcionHub, canEPA, canMantenimiento, canMrpMovil, canRegistroSalida, canRevisionEquipos, canServiciosGenerales, canOts, canGestionUsuarios, isDev.",
     "roles_permisos": [
      "filtrado por role + permisos + epaAdmin (src/config/workAreas.jsx, permissions.js, routeAccess.js)"
     ],
     "datos": {
      "firestore": [
       "profiles"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/AreasTrabajoHubPage.jsx",
      "src/pages/HomeHub.jsx",
      "src/config/workAreas.jsx",
      "src/components/ui/AreasSidebar.jsx",
      "src/components/ui/CommandPalette.jsx",
      "src/hooks/usePinnedModules.js",
      "(móvil) src/features/home/hooks/useStartPermissions.js"
     ],
     "manual": null
    },
    {
     "id": "hub-reportes",
     "nombre": "Hub de reportes",
     "plataforma": "desk",
     "rutas_desk": [
      "/reportes"
     ],
     "pantallas_movil": [],
     "que_hace": "Tarjetas hacia los reportes de cada área filtradas por permiso: Seguridad (/seguridad/metricas), Recepción (/recepcion/metricas), Mantenimiento (/mantenimiento/ots/dashboard) y Horas extra (/horas-extra/reporte). No enlaza el reporte de despacho ni el reporte por andén.",
     "roles_permisos": [
      "saludOcupacional",
      "recepcionReportes",
      "permisos de OTs",
      "horasExtra"
     ],
     "datos": {
      "firestore": [],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/ReportHubPage.jsx"
     ],
     "manual": null
    },
    {
     "id": "version-gate",
     "nombre": "Control de versión de la app",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "VersionGate (src/features/home/components/VersionGate.js)"
     ],
     "que_hace": "Al abrir la app consulta la callable checkAppVersion y, si la versión instalada es menor a la mínima, bloquea el uso y lleva a la tienda. Sustituye la falta de OTA.",
     "roles_permisos": [
      "todos"
     ],
     "datos": {
      "firestore": [],
      "supabase": [],
      "externos": [
       "App Store / Google Play"
      ]
     },
     "estados": [],
     "archivos": [
      "(móvil) src/hooks/useVersionGuard.js",
      "(móvil) src/utils/openOLOAppStore.js",
      "(móvil) functions/index.js checkAppVersion"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "recepcion",
   "nombre": "Recepción",
   "descripcion": "Controla la llegada de mercadería: desde la reserva SRO del camión, la apertura/tarea de apertura, la descarga en andén y la recepción. Mide tiempos por proveedor, andén y tipo (EPA/Cofersa) y mantiene sincronizado el estado de la reserva en SRO.",
   "modulos": [
    {
     "id": "tareas-apertura-epa",
     "nombre": "Recepción EPA: tareas y aperturas de recepción",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "RecepcionEPA (src/features/recepcion/screens/epa/)",
      "RecepcionTareas (src/features/recepcion/screens/epa/RecepcionTareas.js)",
      "MenuAperturasRecepcion (src/features/recepcion/screens/epa/)",
      "NuevaAperturaRecepcion (src/features/recepcion/screens/epa/)"
     ],
     "que_hace": "Lista las tareas del día a partir de las reservas SRO de la bodega (sincroniza hoy y ayer; reservas anteriores por calendario). Desde una reserva se crea la apertura de recepción en dos pasos (Configurar y Datos de Apertura) y se confirma; también existe 'Nueva Apertura' manual y Traslado (descarga sin apertura). Al reabrir datos se crea una nueva apertura con sufijo '- 02'.",
     "roles_permisos": [
      "permisos.despachosEPA",
      "permisos.recepcionAperturaCrear",
      "permisos.canRecepcionCofersa (algunas pantallas)",
      "role administrativo/dev"
     ],
     "datos": {
      "firestore": [
       "aperturasRecepcion",
       "tareas_apertura",
       "subtaskList"
      ],
      "supabase": [
       "SRO: reservations, reservation_statuses, docks, providers"
      ],
      "externos": [
       "SRO (reservas por warehouseId de la bodega)"
      ]
     },
     "estados": [
      "reserva SRO: ARRIVED_PENDING_UNLOAD → IN_PROGRESS/PENDING_DISCHARGE → UNLOADING → DISCHARGED",
      "aperturasRecepcion: en_proceso → finalizada | rechazada"
     ],
     "archivos": [
      "(móvil) src/services/tareasApertura.js",
      "(móvil) src/services/aperturasRecepcion.js",
      "(móvil) src/services/reservasSRO.js",
      "(móvil) src/features/recepcion/hooks/useRecepcionTareas.js",
      "src/services/aperturasRecepcion.js (Desk, lectura de finalizadas)"
     ],
     "manual": "apertura"
    },
    {
     "id": "accion-descarga",
     "nombre": "Acción de descarga",
     "plataforma": "ambas",
     "rutas_desk": [
      "/recepcion/accion-descarga",
      "/recepcion/accion-descarga/:accionId"
     ],
     "pantallas_movil": [
      "AccionDescarga (src/features/recepcion/screens/)",
      "AccionDetalles (src/features/recepcion/screens/)"
     ],
     "que_hace": "Cada descarga de camión/contenedor se crea al finalizar una apertura (o como traslado). El operador pulsa Iniciar (tipo de descarga A granel/Entarimado y cantidad de bultos > 0), puede pausar (solo fin de semana) y pulsa Finalizar. La app móvil cambia la reserva SRO a Descargando/Descargado al iniciar/finalizar; Desk permite el mismo control de iniciar/finalizar con filtros y selección múltiple. Una Cloud Function calcula el tiempo total sin contar 21:30–07:00 CR.",
     "roles_permisos": [
      "permisos.recepcion",
      "permisos.recepcionDescarga",
      "permisos.recepcionDescargaDesk (Desk)",
      "permisos.canRecepcionCofersa",
      "permisos.despachosEPA",
      "permisos.recepcionEliminar (eliminar, dev)"
     ],
     "datos": {
      "firestore": [
       "accion_descarga (startedAt, tipoDescarga, cantidadBultos, completedAt, legado completeAt, tipo)",
       "dashboard_salud_daily (agregados por trigger)"
      ],
      "supabase": [
       "SRO reservations (estado)"
      ],
      "externos": [
       "SRO: app móvil cambia estado al iniciar/finalizar; Cloud Functions Desk sroSyncAccionDescarga + sroSyncBarrido (cada 10 min, últimos 3 días) re-aplican solo hacia adelante"
      ]
     },
     "estados": [
      "Pendiente (sin startedAt) → En proceso (startedAt) → Completada (completedAt) — calculado, no persistido en Desk; móvil usa en_proceso/completada",
      "SRO: UNLOADING al iniciar, DISCHARGED al finalizar"
     ],
     "archivos": [
      "src/pages/Recepcion/AccionDescarga/AccionDescarga.jsx",
      "src/pages/Recepcion/AccionDescarga/AccionDetalle.jsx",
      "functions/sroSyncCore.js",
      "functions/index.js (sroSyncAccionDescarga, sroSyncBarrido)",
      "(móvil) functions/index.js (accionDescargaCalcularTotalTime, notifyAllOnAccionDescargaCreated, dashboardSaludOnAccionDescarga*)"
     ],
     "manual": "apertura"
    },
    {
     "id": "accion-recepcion",
     "nombre": "Acción de recepción",
     "plataforma": "ambas",
     "rutas_desk": [
      "/recepcion/metricas-recepcion (solo reporte)"
     ],
     "pantallas_movil": [
      "AccionRecepcion (src/features/recepcion/screens/)",
      "AccionRecepcionDetalles (src/features/recepcion/screens/)"
     ],
     "que_hace": "Tras la descarga se registra la recepción (conteo/verificación) con Iniciar y Finalizar; la lista carga de 20 en 20. Al crearse una accion_recepcion se envía push a los usuarios y al tocarlo abre la pantalla. Desk solo muestra métricas.",
     "roles_permisos": [
      "permisos.recepcion",
      "permisos.recepcionRecepcion",
      "permisos.recepcionReportes (Desk)"
     ],
     "datos": {
      "firestore": [
       "accion_recepcion",
       "pushTokens"
      ],
      "supabase": [],
      "externos": [
       "Expo Push (notifyAllOnAccionRecepcionCreated)"
      ]
     },
     "estados": [
      "Pendiente → En proceso → Completada"
     ],
     "archivos": [
      "src/pages/Recepcion/MetricasRecepcion.jsx",
      "(móvil) src/features/recepcion/screens/AccionRecepcion*.js"
     ],
     "manual": "recepcion"
    },
    {
     "id": "recepcion-cofersa",
     "nombre": "Recepción Cofersa (lotes de facturas)",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "RecepcionCofersa (src/features/recepcion/screens/cofersa/)",
      "RecepcionFacturasCofersa",
      "RecepcionFacturasDetalle (RecepcionCofersaDetalleScreen.js)",
      "RecepcionFacturasConsolidadas"
     ],
     "que_hace": "Flujo propio del proveedor Cofersa: se agrupan las facturas recibidas en lotes con fotos de evidencia; 'Consolidar' cierra todos los lotes abiertos de la bodega y envía por correo las evidencias (máx. 20 MB); se puede reenviar un lote.",
     "roles_permisos": [
      "permisos.canRecepcionCofersa",
      "permisos.cofersaLotes",
      "permisos.cofersaFotos",
      "permisos.cofersaConsolidar"
     ],
     "datos": {
      "firestore": [
       "recepcionCofersa_lotes",
       "accion_descarga (tipo Cofersa)"
      ],
      "supabase": [],
      "externos": [
       "Correo SMTP (consolidarFacturasCofersa, reenviarFacturaCofersaLote, emailDescargaCofersaOnUpdate)"
      ]
     },
     "estados": [
      "lote: abierto → cerrado (consolidado)"
     ],
     "archivos": [
      "(móvil) src/features/recepcion/screens/cofersa/*",
      "(móvil) functions/index.js"
     ],
     "manual": "recepcion"
    },
    {
     "id": "reportes-descarga",
     "nombre": "Reportes de descarga (métricas)",
     "plataforma": "desk",
     "rutas_desk": [
      "/recepcion/metricas"
     ],
     "pantallas_movil": [],
     "que_hace": "Panel de KPIs de tiempos de descarga por proveedor, starter, bodega y contexto EPA/Cofersa (todo lo no EPA cuenta como Cofersa), con tendencia EPA, tabla de aperturas y export Excel multi-hoja (incl. Tiempos_proveedor). Permite reclasificar el campo tipo de una descarga.",
     "roles_permisos": [
      "permisos.recepcionReportes",
      "permisos.canRecepcionCofersa",
      "permisos.despachosEPA",
      "permisos.recepcionExportar"
     ],
     "datos": {
      "firestore": [
       "accion_descarga (lee y escribe tipo)",
       "dashboard_salud_daily",
       "aperturas",
       "aperturasRecepcion"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Recepcion/MetricasDescarga.jsx",
      "src/utils/metricaRecepcionExcelPro.js"
     ],
     "manual": null
    },
    {
     "id": "reporte-andenes",
     "nombre": "Reporte por andén",
     "plataforma": "desk",
     "rutas_desk": [
      "/recepcion/reporte-andenes"
     ],
     "pantallas_movil": [],
     "que_hace": "Agrupa las descargas por andén normalizado (P11–P16, etc.), con promedio por descarga en h:mm y export a Excel.",
     "roles_permisos": [
      "permisos.recepcionReportes",
      "permisos.canRecepcionCofersa",
      "permisos.despachosEPA"
     ],
     "datos": {
      "firestore": [
       "accion_descarga"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Recepcion/reporteAndenes/ReporteAndenesPage.jsx",
      "src/pages/Recepcion/reporteAndenes/descargasAndenReporte.js",
      "src/pages/Recepcion/reporteAndenes/descargasAndenExcel.js",
      "src/utils/andenes.js",
      "src/components/AndenFilter.jsx"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "despacho",
   "nombre": "Despacho / (New)Despacho",
   "descripcion": "Gestiona la carga de camiones EPA: creación del despacho, fotos por tarima en los slots de carga, asignación de chofer, finalización con consumo automático de tarimas en MRP y emisión de la boleta de salida. Desk lo supervisa en tiempo real y lo reporta.",
   "modulos": [
    {
     "id": "new-despacho",
     "nombre": "(New)Despacho — Despachos EPA (Supabase)",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "DespachoDevHome (src/features/despacho-dev/screens/)",
      "DespachosDevEPA",
      "NuevoDespachoDevEPA",
      "DetalleDespachoDevEPA",
      "DespachosDevFinalizadosEPA"
     ],
     "que_hace": "El operador crea el despacho (placa de contenedor manual), toma foto/escaneo por tarima en el layout de 24 unidades (S=1, D=2), asigna chofer (con foto de cédula y celular para WhatsApp) y finaliza. Al finalizar se consume MRP automáticamente y se genera la boleta; sin chofer queda en chofer_pendiente. Eliminar es lógico (se conserva 7 días).",
     "roles_permisos": [
      "permisos.despacho",
      "despachoCrear",
      "despachoEditar",
      "despachoFotos",
      "despachoChofer",
      "despachoFinalizar",
      "despachoReabrir",
      "despachoEliminar",
      "despachoMrpReintentar",
      "requiere sesión Supabase (SupabaseAuthContext)"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "despacho_dev_despachos",
       "despacho_dev_layout",
       "despacho_dev_fotos",
       "despacho_dev_actividad",
       "despacho_dev_choferes",
       "despacho_dev_boletas",
       "despacho_dev_estados",
       "despacho_dev_mrp_tarimas_config",
       "RPC dd_asignar_chofer, dd_finalizar_despacho, dd_eliminar_despacho_logico, dd_generar_boleta",
       "bucket despacho_dev_fotos / despacho-dev-fotos",
       "MRP mrp_consume_bom"
      ],
      "externos": [
       "Cloud Function consumeTarimasFromExternalApp (Desk functions) con clave DESPACHO-<id>-ARTICULO-<código>",
       "SRO Proceso 3D lee el estado vía ops-3d-snapshot"
      ]
     },
     "estados": [
      "creado → en proceso → (completo) → chofer_pendiente | finalizado → pendiente_validacion (boleta) → despachado | rechazado; eliminado (lógico)"
     ],
     "archivos": [
      "(móvil) src/features/despacho-dev/screens/*",
      "(móvil) src/services/supabaseDespachoDev.js",
      "(móvil) DespachosDevContext",
      "(móvil) docs/despacho-dev-esquema.md",
      "(móvil) docs/despacho-dev-sql.md"
     ],
     "manual": "new-despacho"
    },
    {
     "id": "choferes-fotos-actividad",
     "nombre": "Choferes, Buscar Fotos y Centro de Actividad",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "ChoferesDev (src/features/despacho-dev/screens/)",
      "BuscarFotosDespachoDevEPA",
      "CentroActividadDev (solo dev)"
     ],
     "que_hace": "Buscar Fotos: busca evidencias de tarima por QR (5–50 caracteres). Centro de Actividad: bitácora de acciones de despacho (solo rol dev).",
     "roles_permisos": [
      "permisos.despachoChofer",
      "permisos.despachoFotos",
      "role dev (Centro de Actividad)"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "despacho_dev_choferes",
       "despacho_dev_fotos",
       "despacho_dev_actividad"
      ],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "(móvil) src/features/despacho-dev/screens/*"
     ],
     "manual": "new-despacho"
    },
    {
     "id": "despacho-anterior",
     "nombre": "Despacho EPA (versión anterior, Firestore)",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "DespachoHome (src/features/despacho/screens/DespachoHomeScreen.js)",
      "DespachosEPA",
      "NuevoDespachoEPA",
      "DetalleDespachoEPA",
      "DespachosFinalizadosEPA",
      "BuscarFotosDespachoEPA"
     ],
     "que_hace": "Marcado como 'módulo anterior'; la creación de despachos EPA quedó solo para rol dev y se usa para consultar fotos viejas.",
     "roles_permisos": [
      "permisos.despacho",
      "role dev (despachos EPA)"
     ],
     "datos": {
      "firestore": [
       "despachos (+ items, fotos, layout)",
       "mrpTarimasConfig"
      ],
      "supabase": [
       "mrp_consume_bom"
      ],
      "externos": []
     },
     "estados": [
      "en proceso → finalizado"
     ],
     "archivos": [
      "(móvil) src/features/despacho/screens/*",
      "(móvil) DespachosContext"
     ],
     "manual": "despacho-anterior"
    },
    {
     "id": "despacho-board",
     "nombre": "Despacho en progreso (tablero en tiempo real)",
     "plataforma": "desk",
     "rutas_desk": [
      "/despacho",
      "/despacho/in-progress"
     ],
     "pantallas_movil": [],
     "que_hace": "Kanban/acordeón por estado (máx. 50 por estado) con filtros por texto, estado y fechas; ficha con línea de tiempo del historial; modal 'Cargas en tiempo real' con la cuadrícula de slots y export. Solo lectura, actualizado por Supabase Realtime.",
     "roles_permisos": [
      "permisos.despacho",
      "permisos.despachoCargaRealtime",
      "alcance por bodega vía JWT/RLS"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "despacho_dev_estados",
       "despacho_dev_despachos",
       "despacho_dev_layout",
       "despacho_dev_actividad",
       "canal realtime despachos-dev-cargas"
      ],
      "externos": []
     },
     "estados": [
      "catálogo despacho_dev_estados (en BD); finales despachado/finalizado; excluye eliminado"
     ],
     "archivos": [
      "src/pages/Despacho/Despacho.jsx",
      "src/pages/Despacho/board/DespachoBoardPage.jsx",
      "src/pages/Despacho/board/hooks/*",
      "src/pages/Despacho/board/lib/*",
      "src/services/supabaseDespachoDev.js"
     ],
     "manual": null
    },
    {
     "id": "despacho-reporte",
     "nombre": "Reporte de despachos",
     "plataforma": "desk",
     "rutas_desk": [
      "/despacho/reporte"
     ],
     "pantallas_movil": [],
     "que_hace": "Trae todos los despachos de un rango de fechas con su historial y exporta a Excel. Combina Supabase (despacho_dev_despachos) con el historial anterior al 13/08/2026 en Firestore despachos (+layout).",
     "roles_permisos": [
      "permisos.despacho",
      "permisos.despachoReporte",
      "permisos.despachoExportar"
     ],
     "datos": {
      "firestore": [
       "despachos",
       "despachos/{id}/layout"
      ],
      "supabase": [
       "despacho_dev_despachos",
       "despacho_dev_estados"
      ],
      "externos": []
     },
     "estados": [
      "incluye mrpTraslado.estado"
     ],
     "archivos": [
      "src/pages/Despacho/reporte/DespachoReportePage.jsx",
      "src/pages/Despacho/reporte/despachoReporte.js",
      "src/pages/Despacho/reporte/despachoReporteExcel.js"
     ],
     "manual": null
    },
    {
     "id": "registro-salida-boletas",
     "nombre": "Registro de salida / Boletas de salida (casetilla)",
     "plataforma": "ambas",
     "rutas_desk": [
      "/servicios-generales/boletas-salida"
     ],
     "pantallas_movil": [
      "RegistroSalidaHome (src/features/despacho-dev/screens/)",
      "BoletasSalida",
      "DetalleBoleta",
      "ValidarBoleta"
     ],
     "que_hace": "La boleta (BS-000043) se genera al finalizar un despacho con chofer o manualmente (tipo camión/plataforma/furgón, cargado/vacío). En casetilla se escanea el QR (contiene solo el número), se revisa la cédula, se responden 3 preguntas (identidad, placa camión, placa contenedor), se firma la constancia y se confirma; o se rechaza con motivo (mín. 10 caracteres). El QR se comparte por WhatsApp/correo. Desk replica generar, validar y rechazar (exige login Supabase en /dev/supabase).",
     "roles_permisos": [
      "permisos.boletasSalida",
      "permisos.boletasValidar",
      "permisos.boletasRechazar"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "despacho_dev_boletas",
       "despacho_dev_choferes",
       "RPC dd_generar_boleta_manual, dd_validar_boleta, dd_rechazar_boleta",
       "bucket despacho-dev-fotos (firma, cédula)"
      ],
      "externos": [
       "WhatsApp/correo (compartir QR)"
      ]
     },
     "estados": [
      "pendiente_validacion → despachado | rechazado; anulada"
     ],
     "archivos": [
      "src/pages/ServiciosGenerales/Boletas/*",
      "src/services/despachoDev/boletasDev.js",
      "(móvil) src/features/despacho-dev/screens/*Boleta*",
      "(móvil) docs/boletas-salida.md"
     ],
     "manual": "registro-salida"
    }
   ]
  },
  {
   "id": "documentacion",
   "nombre": "Documentación",
   "descripcion": "Biblioteca documental de la operación organizada por colecciones (carpetas). Centraliza procedimientos y formatos de seguridad.",
   "modulos": [
    {
     "id": "documentacion",
     "nombre": "Biblioteca de documentos",
     "plataforma": "desk",
     "rutas_desk": [
      "/documentacion"
     ],
     "pantallas_movil": [],
     "que_hace": "Permite crear colecciones y subir, editar o borrar documentos y fichas. Aparece dentro del área Seguridad. En móvil solo existe la bandera de permiso, sin pantalla.",
     "roles_permisos": [
      "permisos.documentacion",
      "permisos.saludOcupacional"
     ],
     "datos": {
      "firestore": [
       "documentacion",
       "colecciones",
       "fichas"
      ],
      "supabase": [],
      "externos": [
       "Firebase Storage"
      ]
     },
     "estados": [],
     "archivos": [
      "src/pages/Documentacion/DocumentacionPage.jsx"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "epa",
   "nombre": "EPA",
   "descripcion": "Vista para el cliente EPA y usuarios restringidos a EPA: consulta de aperturas finalizadas con fotos y exportación. Los perfiles epaAdmin solo ven esta área (y MRP Tarimas si tienen permiso).",
   "modulos": [
    {
     "id": "epa-aperturas-finalizadas",
     "nombre": "Panel EPA y aperturas finalizadas",
     "plataforma": "desk",
     "rutas_desk": [
      "/epa",
      "/epa/aperturas-finalizadas",
      "/seguridad/aperturas/detalle/:id (permitido a epaAdmin)"
     ],
     "pantallas_movil": [],
     "que_hace": "Hub EPA con el listado de aperturas finalizadas (aperturas + aperturasRecepcion) filtrado por tenant/company, detalle y exportación. EpaAdminRouteGuard restringe a epaAdmin a /, /epa/*, /config-region, detalle de apertura y las rutas MRP permitidas.",
     "roles_permisos": [
      "permisos.epa",
      "permisos.despachosEPA",
      "profile.epaAdmin",
      "src/config/epaOnlyUids.js (isEpaRestrictedUser)"
     ],
     "datos": {
      "firestore": [
       "aperturas",
       "aperturasRecepcion"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [
      "finalizada"
     ],
     "archivos": [
      "src/pages/EPA/EPAHubPage.jsx",
      "src/pages/EPA/AperturasFinalizadasEPA.jsx",
      "src/services/aperturas.js",
      "src/services/aperturasRecepcion.js",
      "src/config/epaOnlyUids.js"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "seguridad",
   "nombre": "Seguridad (SSO)",
   "descripcion": "Seguridad física y operativa de la bodega: aperturas de contenedores antes de descargar, ingreso y marcas de terceros, gafetes, visados firmados y checklist diario de equipos. Antes se llamaba Salud Ocupacional (/salud/* redirige a /seguridad/*; en móvil sigue llamándose Salud Ocupacional).",
   "modulos": [
    {
     "id": "aperturas",
     "nombre": "Aperturas de contenedor",
     "plataforma": "ambas",
     "rutas_desk": [
      "/seguridad/aperturas",
      "/seguridad/aperturas/finalizadas",
      "/seguridad/aperturas/rechazadas",
      "/seguridad/aperturas/detalle/:id"
     ],
     "pantallas_movil": [
      "MenuAperturas (src/features/salud-ocupacional/screens/aperturas/MenuAperturasScreen.js)",
      "NuevaApertura",
      "AdministrarAperturas",
      "AperturasProceso",
      "AperturasFinalizadas",
      "AperturasRechazadas",
      "DetalleApertura",
      "FormularioProveedorNacional / FormularioZonaFranca / FormularioNacionalizados",
      "RS* (aperturas/RS/)",
      "RF* (aperturas/RF/)"
     ],
     "que_hace": "Seguridad inicia la apertura por tipo (Proveedor Nacional, Zona Franca, Nacionalizados — este exige ficha en el perfil), llena el formulario (DUA/Marchamo, contenedor, estado aforo, levante, foto factura), la Revisión de Seguridad (RS, 7 puntos) y el Registro Fotográfico (RF), y finaliza. Puede rechazar con motivo (información incompleta/errónea, marchamo comprometido, descarga ya iniciada, otro). Al finalizar se crea la accion_descarga. Desk administra (finalizar, reabrir, rechazar, eliminar, exportar fotos).",
     "roles_permisos": [
      "permisos.saludOcupacional",
      "segAperturaCrear",
      "segAperturaGestionar",
      "segAperturaRechazar",
      "segAperturaEliminar",
      "segExportar",
      "(implicadas por saludOcupacional, epa o despachosEPA en móvil)"
     ],
     "datos": {
      "firestore": [
       "aperturas",
       "aperturasRecepcion",
       "accion_descarga (creada al finalizar)",
       "dashboard_salud_daily"
      ],
      "supabase": [],
      "externos": [
       "Firebase Storage (fotos RF)",
       "Expo Push (notifyAllOnAperturaCreated)"
      ]
     },
     "estados": [
      "en_proceso → finalizada | rechazada; reabrir: finalizada → en_proceso"
     ],
     "archivos": [
      "src/pages/SSO/Seguridad/Aperturas/*",
      "src/services/aperturas.js",
      "(móvil) src/features/salud-ocupacional/screens/aperturas/**",
      "(móvil) AperturasContext",
      "(móvil) functions/index.js aperturaCalcularTiempoEnProceso"
     ],
     "manual": "salud-ocupacional"
    },
    {
     "id": "terceros-gafetes",
     "nombre": "Usuarios terceros, ingreso y gafetes",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "UsuariosTerceros (src/features/salud-ocupacional/screens/terceros/UsuariosTercerosScreen.js)",
      "IngresoTerceros (IngresoTercerosScreen.js)"
     ],
     "que_hace": "Alta, edición y bloqueo de contratistas y visitas con motivo (Descarga, Etiquetado, Inventario, Limpieza, Mantenimiento, Seguridad, Transportista). Se generan gafetes QR individuales o en hoja (máx. 9 por hoja) enviados por correo. Las entradas y salidas se registran en controlTerceros; a las 23:59 se cierran automáticamente las entradas sin salida. Desk no tiene página propia: se consultan en Control de marcas.",
     "roles_permisos": [
      "permisos.segTerceros",
      "permisos.segGafetes",
      "permisos.saludOcupacional"
     ],
     "datos": {
      "firestore": [
       "usuariosTerceros",
       "controlTerceros"
      ],
      "supabase": [],
      "externos": [
       "Correo (sendTerceroQrBadge, sendTercerosQrBadgesSheet)",
       "expo-mail-composer"
      ]
     },
     "estados": [
      "tercero: activo | inactivo (bloqueado)",
      "controlTerceros.tipo: ENTRADA | SALIDA"
     ],
     "archivos": [
      "(móvil) src/features/salud-ocupacional/screens/terceros/*",
      "(móvil) functions/index.js autoCerrarEntradasTerceros",
      "src/services/controlTerceros.js (Desk)"
     ],
     "manual": "salud-ocupacional"
    },
    {
     "id": "control-marcas",
     "nombre": "Control de marcas",
     "plataforma": "desk",
     "rutas_desk": [
      "/seguridad/control-marcas",
      "/seguridad/control-marcas/historial"
     ],
     "pantallas_movil": [],
     "que_hace": "Muestra las marcas de entrada/salida del día y un historial por rango, junto con los terceros activos, y exporta a Excel.",
     "roles_permisos": [
      "permisos.saludOcupacional",
      "permisos.segMarcas",
      "permisos.segExportar"
     ],
     "datos": {
      "firestore": [
       "controlMarcas/{dayKey}/marcas",
       "usuariosTerceros",
       "controlTerceros",
       "profiles"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/SSO/Seguridad/ControlMarcas/ControlMarcas.jsx",
      "src/pages/SSO/Seguridad/ControlMarcas/HistorialMarcas.jsx",
      "src/utils/historialMarcasExcel.js"
     ],
     "manual": null
    },
    {
     "id": "visados",
     "nombre": "Visados",
     "plataforma": "ambas",
     "rutas_desk": [
      "/seguridad/visado",
      "/seguridad/visado/generar",
      "/seguridad/visados"
     ],
     "pantallas_movil": [
      "Visados (terceros/)",
      "FirmaVisadosList",
      "FirmaVisados",
      "ConsultaVisados"
     ],
     "que_hace": "Desk crea el visado (VIS-…) que deben firmar Colaborador y Representante. En móvil se firma desde la lista de pendientes (firma subida por la callable uploadVisadoSignature) y se consulta. Con todas las firmas, Desk genera el PDF (jsPDF), lo sube a Storage y lo marca firmado.",
     "roles_permisos": [
      "permisos.saludOcupacional",
      "segVisadosCrear (Desk)",
      "segVisadosPdf (Desk)",
      "segVisadosFirmar (móvil)"
     ],
     "datos": {
      "firestore": [
       "visados",
       "visadosPorFirmar"
      ],
      "supabase": [],
      "externos": [
       "Firebase Storage (firmas, PDF)"
      ]
     },
     "estados": [
      "PENDIENTE → PARCIAL → FIRMADO (firmado: true, pdfUrl)"
     ],
     "archivos": [
      "src/pages/SSO/Seguridad/Visados/*",
      "(móvil) src/features/salud-ocupacional/screens/terceros/*Visados*",
      "(móvil) functions/index.js uploadVisadoSignature"
     ],
     "manual": "salud-ocupacional"
    },
    {
     "id": "revision-equipos",
     "nombre": "Revisión diaria de equipos (checklist)",
     "plataforma": "movil",
     "rutas_desk": [
      "/seguridad/equipos (placeholder sin implementar)"
     ],
     "pantallas_movil": [
      "RevisionEquipos (src/features/salud-ocupacional/screens/equipos/)",
      "EquiposChecklist",
      "EquiposForm",
      "PanelEquiposScreen",
      "EquipoInfoScreen"
     ],
     "que_hace": "El operador elige el equipo (o escanea su QR) y responde 22 preguntas (q0–q19 Sí/No, q20 horómetro, q21 otro fallo); turno Mañana antes de 14:30 CR y Tarde después. Si reporta falla se notifica por push a Mantenimiento. Procesos automáticos cierran los turnos a las 14:30, 20:00 y reinician a las 23:59.",
     "roles_permisos": [
      "permisos.segEquiposChecklist (implicada por saludOcupacional o mantenimiento)"
     ],
     "datos": {
      "firestore": [
       "equipos",
       "checklists_diarias ({equipo}_{día}_{turno})",
       "dashboard_salud_daily"
      ],
      "supabase": [],
      "externos": [
       "Expo Push (notifyMantenimientoOnChecklistFallaCreated)"
      ]
     },
     "estados": [
      "checklist: en registro → finalizado (auto 14:30/20:00)",
      "equipo: Activo | Inactivo | Mantenimiento; fallaActiva true/false"
     ],
     "archivos": [
      "(móvil) src/features/salud-ocupacional/screens/equipos/*",
      "(móvil) functions/index.js resetChecklistDiaria, finalizarRegistroChecklistDiaria*"
     ],
     "manual": "revision-equipos"
    },
    {
     "id": "metricas-seguridad",
     "nombre": "Reportes de Seguridad",
     "plataforma": "desk",
     "rutas_desk": [
      "/seguridad/metricas"
     ],
     "pantallas_movil": [],
     "que_hace": "Dashboard de aperturas, descargas y checklists a partir de agregados diarios por tenant/bodega (mantenidos por triggers del repo móvil y refresco cada 30 min).",
     "roles_permisos": [
      "permisos.saludOcupacional"
     ],
     "datos": {
      "firestore": [
       "dashboard_salud_daily",
       "aperturas",
       "checklists_diarias"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/SSO/Seguridad/MetricaSaludOcupacional.jsx",
      "(móvil) functions/index.js dashboardSalud*, refreshDashboardSaludTodayAndYesterday"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "salud-ocupacional",
   "nombre": "Salud Ocupacional",
   "descripcion": "Área prevista para bienestar, exámenes y seguimiento de salud del personal. Hoy es solo un placeholder 'Próximamente'; sus módulos anteriores pasaron a Seguridad.",
   "modulos": [
    {
     "id": "salud-ocupacional-placeholder",
     "nombre": "Salud Ocupacional (próximamente)",
     "plataforma": "desk",
     "rutas_desk": [
      "/salud-ocupacional (solo tarjeta comingSoon; no hay Route en App.jsx)"
     ],
     "pantallas_movil": [
      "SaludOcupacional (src/features/salud-ocupacional/screens/SaludOcupacionalScreen.js) — en móvil es el hub de Seguridad: Aperturas, Revisión de equipos, Usuarios terceros, Firma visados"
     ],
     "que_hace": "En Desk muestra un mensaje de próximamente. En móvil el nombre 'Salud Ocupacional' corresponde al hub de los módulos de Seguridad.",
     "roles_permisos": [
      "móvil: admin/dev, saludOcupacional o cualquier permiso seg*"
     ],
     "datos": {
      "firestore": [],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/config/workAreas.jsx (comingSoon)"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "mantenimiento",
   "nombre": "Mantenimiento (equipos y OTs)",
   "descripcion": "Inventario de equipos de bodega (montacargas, apiladores, carretillas) con QR, y el ciclo completo de órdenes de trabajo correctivas y preventivas. Da trazabilidad de fallas y tiempos de respuesta, y alimenta la escena 3D de SRO.",
   "modulos": [
    {
     "id": "equipos",
     "nombre": "Panel de equipos",
     "plataforma": "ambas",
     "rutas_desk": [
      "/mantenimiento",
      "/mantenimiento/equipos",
      "/mantenimiento/equipos/:id"
     ],
     "pantallas_movil": [
      "MantenimientoScreen (src/features/mantenimiento/screens/MantenimientoScreen.js)",
      "PanelEquiposScreen",
      "EquipoInfoScreen"
     ],
     "que_hace": "Desk: alta, edición y cambio de estado de equipos; genera la etiqueta QR y la envía por correo (callable sendEquipoQrLabel). Móvil: consulta del panel, ficha del equipo e historial de fallas (últimos 50 checklists); crear equipos y QR solo en Desk.",
     "roles_permisos": [
      "permisos.mantenimiento",
      "equiposCrear",
      "equiposEditar",
      "equiposQr"
     ],
     "datos": {
      "firestore": [
       "equipos",
       "checklists_diarias",
       "mail_logs"
      ],
      "supabase": [],
      "externos": [
       "Gmail SMTP (nodemailer)"
      ]
     },
     "estados": [
      "Activo | Inactivo | Mantenimiento; fallaActiva"
     ],
     "archivos": [
      "src/pages/Mantenimiento/Equipos/PanelEquiposMantenimiento.jsx",
      "src/pages/Mantenimiento/Equipos/EquipoInfoPage.jsx",
      "functions/index.js (sendEquipoQrLabel)"
     ],
     "manual": "mantenimiento"
    },
    {
     "id": "ots",
     "nombre": "Órdenes de trabajo (OTs)",
     "plataforma": "ambas",
     "rutas_desk": [
      "/mantenimiento/ots",
      "/mantenimiento/OTsPage",
      "/mantenimiento/ots/finalizadas",
      "/mantenimiento/ots-solicitud/:id"
     ],
     "pantallas_movil": [
      "OTScreen (src/features/servicios-generales/screens/)",
      "CreatingOT",
      "OTProceso",
      "OTGestion",
      "OTGestionDetalle"
     ],
     "que_hace": "Se crea una solicitud (SOL-OT-<timestamp>, prioridad Alta/Media/Baja, equipo, lugar). Gestión asigna responsables y prioridad, la pasa a En proceso y agrega subtareas del catálogo subtaskList con cronómetro (lunes a viernes). Al completar pasa a En revisión, desde donde se finaliza con nota (tiempo de respuesta) o se devuelve a En proceso. Desde 9.3.1 el móvil tiene tablero de gestión equivalente al Desk.",
     "roles_permisos": [
      "role administrativo/dev o permisos.mantenimiento (total)",
      "otsVer",
      "otsCrear",
      "otsGestionar",
      "otsFinalizar",
      "otsEliminar"
     ],
     "datos": {
      "firestore": [
       "solicitudesOT (OTState)",
       "solicitudesOT/{id}/subtareas",
       "subtaskList",
       "equipos"
      ],
      "supabase": [
       "mant_ots, mant_ot_subtareas, mant_equipos (contrato SRO 1E, documentado en docs/sro-1e-mantenimiento.md)"
      ],
      "externos": [
       "SRO Proceso 3D (bloque maintenance, en diseño)"
      ]
     },
     "estados": [
      "Solicitada (UI 'Pendiente') → En proceso → En revisión → Finalizada; En revisión → En proceso (devolver)"
     ],
     "archivos": [
      "src/pages/Mantenimiento/OTs/OTsPage.jsx",
      "src/pages/Mantenimiento/OTs/OTsHubMantenimiento.jsx",
      "src/pages/Mantenimiento/OTs/OTsSolDetallePage.jsx",
      "src/config/otAccess.js",
      "src/config/otOptions.js",
      "src/services/otCatalogs.js",
      "(móvil) src/hooks/useOtAccess.js",
      "(móvil) src/features/servicios-generales/screens/OT*"
     ],
     "manual": "gestion-ots"
    },
    {
     "id": "mantenimiento-programado",
     "nombre": "Mantenimiento programado",
     "plataforma": "desk",
     "rutas_desk": [
      "/mantenimiento/ots/programado"
     ],
     "pantallas_movil": [],
     "que_hace": "Define mantenimientos preventivos periódicos por equipo; una función diaria crea las OTs cuando vencen (también ejecutable a mano).",
     "roles_permisos": [
      "permisos.mantenimiento",
      "permisos.otsProgramado"
     ],
     "datos": {
      "firestore": [
       "solicitudesOT",
       "equipos"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Mantenimiento/OTs/ScheduledMaintenancePage.jsx",
      "src/utils/scheduledMaintenance.js",
      "functions/index.js (scheduledMaintenanceDailyCheck, runScheduledMaintenanceNow)"
     ],
     "manual": null
    },
    {
     "id": "ots-dashboard",
     "nombre": "Dashboard de OTs",
     "plataforma": "desk",
     "rutas_desk": [
      "/mantenimiento/ots/dashboard"
     ],
     "pantallas_movil": [],
     "que_hace": "Métricas de OTs por periodo (volumen, estados, tiempos de respuesta, responsables).",
     "roles_permisos": [
      "cualquier permiso de OTs"
     ],
     "datos": {
      "firestore": [
       "solicitudesOT",
       "solicitudesOT/{id}/subtareas"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Mantenimiento/OTs/OTsDashboardPage.jsx",
      "src/pages/Mantenimiento/OTs/dashboard/*"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "servicios-generales",
   "nombre": "Servicios Generales",
   "descripcion": "Solicitudes internas de servicios de planta y control de acceso de terceros en portería. En Desk también agrupa las boletas de salida y el pesaje de tarimas.",
   "modulos": [
    {
     "id": "sg-ots",
     "nombre": "OTs de Servicios Generales",
     "plataforma": "ambas",
     "rutas_desk": [
      "/servicios-generales",
      "/servicios-generales/ordenes-trabajo",
      "/servicios-generales/ordenes-trabajo/crear",
      "/servicios-generales/ordenes-trabajo/gestion"
     ],
     "pantallas_movil": [
      "OTScreen / CreatingOT / OTProceso (mismas pantallas del módulo OTs)"
     ],
     "que_hace": "Puerta de entrada para que cualquier área cree y siga sus solicitudes de OT; en gestión el usuario ve las que creó (match por uid, con nombre/email de respaldo). Usa la misma colección solicitudesOT que Mantenimiento.",
     "roles_permisos": [
      "permisos.serviciosGenerales",
      "permisos.otsCrear"
     ],
     "datos": {
      "firestore": [
       "solicitudesOT"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [
      "igual que OTs"
     ],
     "archivos": [
      "src/pages/ServiciosGenerales/ServiciosGeneralesOrdenesTrabajo.jsx",
      "src/pages/ServiciosGenerales/ServiciosGeneralesOTCrear.jsx",
      "src/pages/ServiciosGenerales/ServiciosGeneralesOTGestion.jsx"
     ],
     "manual": "gestion-ots"
    },
    {
     "id": "validar-ingreso",
     "nombre": "Validar ingreso",
     "plataforma": "ambas",
     "rutas_desk": [
      "/servicios-generales/validar-ingreso"
     ],
     "pantallas_movil": [
      "ValidarIngreso (src/features/servicios-generales/screens/ValidacionIngresoScreen.js)"
     ],
     "que_hace": "En portería se escanea el QR del gafete o se digita la cédula para verificar si el tercero está registrado. Solo consulta: no registra la entrada ni (según manual) revisa si el tercero está bloqueado.",
     "roles_permisos": [
      "permisos.serviciosGenerales"
     ],
     "datos": {
      "firestore": [
       "usuariosTerceros"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/ServiciosGenerales/ValidarIngreso.jsx",
      "(móvil) src/features/servicios-generales/screens/ValidacionIngresoScreen.js"
     ],
     "manual": "validar-ingreso"
    }
   ]
  },
  {
   "id": "zona-franca",
   "nombre": "Zona Franca / Pesaje de tarimas",
   "descripcion": "Registro y consulta del peso de tarimas para control de Zona Franca. Solo existe en Desk, colgado de Servicios Generales y con atajo /pesado.",
   "modulos": [
    {
     "id": "pesaje-tarimas",
     "nombre": "Pesaje de tarimas",
     "plataforma": "desk",
     "rutas_desk": [
      "/pesado",
      "/servicios-generales/pesaje-tarimas",
      "/servicios-generales/pesaje-tarimas/registrar",
      "/servicios-generales/pesaje-tarimas/consultar"
     ],
     "pantallas_movil": [],
     "que_hace": "Registrar: se captura el número y el peso de las tarimas y se guarda por número. Consultar: búsqueda por número de pesaje.",
     "roles_permisos": [
      "permisos.pesajeTarimas",
      "permisos.pesajeRegistrar"
     ],
     "datos": {
      "firestore": [
       "pesajes/{numero}"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Zona Franca/PesajeTarimas.jsx",
      "src/pages/Zona Franca/RegistrarTarimas.jsx",
      "src/pages/Zona Franca/ConsultarTarimas.jsx"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "mrp-tarimas",
   "nombre": "MRP Tarimas",
   "descripcion": "Inventario de tarimas (artículos) e insumos de reparación por bodega y por cliente/tienda, con ajustes, traslados, descartes, recetas (BOM) y consumo. Se descuenta solo al finalizar cada despacho.",
   "modulos": [
    {
     "id": "mrp-desk",
     "nombre": "MRP Tarimas (Desk)",
     "plataforma": "desk",
     "rutas_desk": [
      "/mrp-tarimas/dashboard",
      "/mrp-tarimas/inventario/:tab (articulos|insumos|tiendas)",
      "/mrp-tarimas/movimientos",
      "/mrp-tarimas/eventos",
      "/mrp-tarimas/insumos-registro",
      "/mrp-tarimas/descartes",
      "/mrp-tarimas/catalogos/:tab"
     ],
     "pantallas_movil": [],
     "que_hace": "Dashboard de existencias, inventario por artículo/insumo/tienda, historial de movimientos, registro de eventos e insumos, descartes y catálogos (artículos, insumos, clientes, tiendas, BOM). Ajustes positivos/negativos y traslados entre artículos o almacenes; reporte Excel. epaAdmin queda limitado a Dashboard, Inventario y Movimientos en solo lectura salvo permiso explícito.",
     "roles_permisos": [
      "permisos.mrpTarimas",
      "mrpInsumos",
      "mrpAjustes",
      "mrpTraslados",
      "mrpInsumosMovimientos",
      "mrpCatalogos",
      "mrpExportar",
      "src/config/mrpAccess.js"
     ],
     "datos": {
      "firestore": [
       "profiles"
      ],
      "supabase": [
       "pallet_warehouses",
       "pallet_articulos",
       "pallet_tiendas",
       "pallet_clientes",
       "pallet_motivos",
       "pallet_inventory_articulo",
       "pallet_movimientos_articulo",
       "pallet_descartes_articulo",
       "mrp_insumos",
       "mrp_boms",
       "mrp_bom_insumos",
       "mrp_eventos",
       "RPC mrp_create_*, mrp_update_bom, mrp_delete_tienda, mrp_consume_insumos, mrp_consume_bom, mrp_articulo_transfer, mrp_articulo_warehouse_transfer, mrp_articulo_ajuste_positivo, mrp_articulo_ajuste_negativo"
      ],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/MRP/*",
      "src/hooks/mrp/*",
      "src/services/mrp/catalogos.js",
      "src/config/mrpAccess.js",
      "src/utils/mrpExcelReport.js",
      "supabase/*.sql"
     ],
     "manual": null
    },
    {
     "id": "mrp-movil",
     "nombre": "MRP móvil (insumos, consumo, BOM)",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "MrpHub (src/features/mrp/screens/)",
      "MrpInsumos (InsumosScreen)",
      "MrpConsumoInsumos",
      "MrpBoms",
      "MrpBomDetalle",
      "MrpHistorial"
     ],
     "que_hace": "En piso se consultan existencias de insumos, se registra consumo (1–999999) o consumo por receta BOM (multiplicador 1–9999) y se revisa el historial (últimos 200 eventos), con realtime de Supabase.",
     "roles_permisos": [
      "permisos.mrpMovil (implicada por mrpTarimas o mrpInsumos)"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "mrp_insumos",
       "mrp_boms",
       "mrp_eventos",
       "RPC mrp_consume_insumos, mrp_consume_bom"
      ],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "(móvil) src/features/mrp/screens/*"
     ],
     "manual": "mrp"
    },
    {
     "id": "mrp-config",
     "nombre": "Configuración MRP (entidades, motivos, tarimas por despacho)",
     "plataforma": "ambas",
     "rutas_desk": [
      "/dev/config-modulos/mrp-tarimas",
      "/dev/config-modulos/mrp-tarimas/entidades",
      "/dev/config-modulos/mrp-tarimas/motivos"
     ],
     "pantallas_movil": [
      "MrpTarimasConfig (src/features/despacho/screens/MrpTarimasConfigScreen.js)"
     ],
     "que_hace": "Solo rol dev. Define qué artículo se consume por tipo de tarima en despacho (Sencilla S = A0001, Doble/Triple/Cuádruple D = A0002), entidades y motivos de movimiento.",
     "roles_permisos": [
      "role dev"
     ],
     "datos": {
      "firestore": [
       "mrpTarimasConfig (despacho anterior)"
      ],
      "supabase": [
       "despacho_dev_mrp_tarimas_config",
       "pallet_motivos"
      ],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/MRP/ConfigMRPTarimas.jsx",
      "src/pages/MRP/ConfigMRPEntidades.jsx",
      "src/pages/MRP/ConfigMRPMotivos.jsx"
     ],
     "manual": "config-tarimas"
    },
    {
     "id": "mrp-consumo-despacho",
     "nombre": "Consumo automático de tarimas por despacho",
     "plataforma": "ambas",
     "rutas_desk": [],
     "pantallas_movil": [
      "DetalleDespachoDevEPA (al finalizar)"
     ],
     "que_hace": "Al finalizar un despacho la app llama a la callable consumeTarimasFromExternalApp, que descuenta del inventario MRP con clave idempotente DESPACHO-<id>-ARTICULO-<código>; existe respaldo en Supabase y reintento manual (despachoMrpReintentar).",
     "roles_permisos": [
      "permisos.despachoFinalizar",
      "permisos.despachoMrpReintentar"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "mrp_external_consumptions / respaldo 20261021_mrp_consumo_despachos_respaldo",
       "pallet_movimientos_articulo"
      ],
      "externos": []
     },
     "estados": [
      "mrpTraslado.estado del despacho"
     ],
     "archivos": [
      "functions/index.js (consumeTarimasFromExternalApp)",
      "functions/mrpDespachoConsumption.js"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "ops3d",
   "nombre": "Ops 3D (Proceso 3D de SRO)",
   "descripcion": "Exposición de la operación en vivo de AppOLO hacia la escena 3D de SRO: despachos en curso, fotos, chofer/boleta y personal en sitio. No tiene pantalla en AppOLO; es una integración servidor-servidor.",
   "modulos": [
    {
     "id": "ops-3d-snapshot",
     "nombre": "Edge Function ops-3d-snapshot",
     "plataforma": "desk",
     "rutas_desk": [],
     "pantallas_movil": [],
     "que_hace": "Etapa A devuelve solo despachos (receptions [] y equipment null). No envía cédulas, firmas ni notas.",
     "roles_permisos": [
      "permiso SRO proceso3d.view / proceso3d.personal.view (Matriz de Permisos de SRO)"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "despacho_dev_despachos",
       "despacho_dev_layout",
       "despacho_dev_fotos",
       "despacho_dev_choferes",
       "despacho_dev_boletas",
       "ops3d_personal_dia",
       "ops3d_personal_sync",
       "equivalencia almacén SRO → bodega",
       "triggers de aviso y canal ops3d:<bodega_id>"
      ],
      "externos": [
       "SRO (consumidor)"
      ]
     },
     "estados": [
      "etapa A (despachos) en producción de rama; etapa B (recepciones y equipos/OTs) pendiente"
     ],
     "archivos": [
      "supabase/functions/ops-3d-snapshot/*",
      "supabase/functions/_shared/sroAuth.ts, fotos.ts, choferBoleta.ts",
      "supabase/migrations/20261103_ops3d_etapa_a.sql",
      "supabase/migrations/20261105_ops3d_personal.sql",
      "docs/sro-1e-mantenimiento.md"
     ],
     "manual": null
    },
    {
     "id": "ops3d-personal-sync",
     "nombre": "Personal en sitio (BIT2 → Supabase)",
     "plataforma": "desk",
     "rutas_desk": [],
     "pantallas_movil": [],
     "que_hace": "Proceso del servicio bit2-api que cada 60 s lee las marcas del día del reloj BIT2, resuelve coordinador y gerente con la configuración de Firestore, hace upsert en ops3d_personal_dia y, si hubo cambios, notifica por RPC ops3d_notify_personal. Solo para company OLO.",
     "roles_permisos": [],
     "datos": {
      "firestore": [
       "overtimeUsers / configuración de coordinadores"
      ],
      "supabase": [
       "ops3d_personal_dia",
       "ops3d_personal_sync",
       "RPC ops3d_notify_personal"
      ],
      "externos": [
       "BIT2 SQL Server (dbo.GLogs)"
      ]
     },
     "estados": [],
     "archivos": [
      "bit2-api/src/ops3dPersonalSync.js",
      "bit2-api/src/personalLib.js"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "horas-extra",
   "nombre": "Horas extra y asistencia",
   "descripcion": "Calcula las horas extra desde las marcas del reloj BIT2 y las pasa por aprobación de coordinador y validación de gerencia, con reporte mensual por cortes. También permite consultar marcas de asistencia.",
   "modulos": [
    {
     "id": "horas-extra-aprobaciones",
     "nombre": "Aprobaciones de horas extra (coordinador y gerencia)",
     "plataforma": "desk",
     "rutas_desk": [
      "/horas-extra",
      "/horas-extra/gerencia"
     ],
     "pantallas_movil": [],
     "que_hace": "Lista las horas extra calculadas por empleado y corte; el coordinador aprueba o rechaza y luego gerencia valida.",
     "roles_permisos": [
      "role administrativo/dev",
      "permisos.horasExtra",
      "heAprobar"
     ],
     "datos": {
      "firestore": [
       "overtimeApprovals",
       "overtime_manager_validated",
       "overtimeUsers",
       "feriadosAnuales"
      ],
      "supabase": [],
      "externos": [
       "BIT2 vía bit2-api (VITE_OVERTIME_API_URL) o callables mssql getOvertimeRecords/decideOvertimeRecord"
      ]
     },
     "estados": [
      "pending → approved | rejected → validado por gerencia"
     ],
     "archivos": [
      "src/pages/Administracion/Overtime/OvertimeApprovals.jsx",
      "src/pages/Administracion/Overtime/OvertimeManagerApprovals.jsx",
      "src/services/overtimeApi.js",
      "src/hooks/useOvertimeCutoff.js",
      "src/utils/overtimeCutoffs.js"
     ],
     "manual": null
    },
    {
     "id": "horas-extra-reporte",
     "nombre": "Reporte mensual de horas extra",
     "plataforma": "desk",
     "rutas_desk": [
      "/horas-extra/reporte"
     ],
     "pantallas_movil": [],
     "que_hace": "Consolida por corte las horas aprobadas y exporta a Excel.",
     "roles_permisos": [
      "permisos.horasExtra",
      "heExportar"
     ],
     "datos": {
      "firestore": [
       "overtimeApprovals",
       "overtime_manager_validated"
      ],
      "supabase": [],
      "externos": [
       "BIT2"
      ]
     },
     "estados": [],
     "archivos": [
      "src/pages/Administracion/Overtime/OvertimeMonthlyReport.jsx",
      "src/utils/overtimeExcel.js"
     ],
     "manual": null
    },
    {
     "id": "horas-extra-usuarios-config",
     "nombre": "Usuarios, escalas y configuración de horas extra",
     "plataforma": "desk",
     "rutas_desk": [
      "/horas-extra/usuarios",
      "/dev/config-modulos/horas-extra"
     ],
     "pantallas_movil": [],
     "que_hace": "Administra empleados/coordinadores (correos), escalas y feriados del módulo; la configuración global es solo dev.",
     "roles_permisos": [
      "heUsuarios",
      "role dev (config, coordinadores)"
     ],
     "datos": {
      "firestore": [
       "overtimeUsers",
       "feriadosAnuales"
      ],
      "supabase": [],
      "externos": [
       "BIT2 (users-sync, coordinadores)"
      ]
     },
     "estados": [],
     "archivos": [
      "src/pages/Administracion/Overtime/OvertimeUsersAdmin.jsx",
      "src/pages/Administracion/Overtime/OvertimeSettingsHub.jsx"
     ],
     "manual": null
    },
    {
     "id": "marcas-asistencia",
     "nombre": "Marcas de asistencia",
     "plataforma": "desk",
     "rutas_desk": [
      "/horas-extra/marcas"
     ],
     "pantallas_movil": [],
     "que_hace": "Consulta la hora de entrada/salida real de cada empleado contra su horario (vistas view_calculatedAttendance y view_schedules de BIT2).",
     "roles_permisos": [
      "role administrativo/dev",
      "permisos.horasExtra"
     ],
     "datos": {
      "firestore": [],
      "supabase": [],
      "externos": [
       "BIT2 vía bit2-api GET /attendance/marks"
      ]
     },
     "estados": [],
     "archivos": [
      "src/pages/Administracion/AttendanceMarks.jsx",
      "docs/attendance-marks-guia.md",
      "docs/marcas-entrada.md"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "administracion",
   "nombre": "Administración (usuarios y permisos)",
   "descripcion": "Gestión de usuarios, roles, permisos por botón y del catálogo de países, compañías y bodegas. Define qué ve y qué puede hacer cada persona en ambas apps.",
   "modulos": [
    {
     "id": "usuarios",
     "nombre": "Usuarios",
     "plataforma": "ambas",
     "rutas_desk": [
      "/administracion",
      "/administracion/usuarios"
     ],
     "pantallas_movil": [
      "UserAdmin (src/features/users/screens/UsersAdminScreen.js)",
      "UserScreen"
     ],
     "que_hace": "Lista y edita perfiles (rol, tenant, company, bodegas, permisos o rol de permisos con excepciones). En Desk crear/eliminar es solo dev mediante callables (adminCreateUser/adminDeleteUser; En móvil los cambios se escriben directo en profiles y eliminar usa deleteUserAuth.",
     "roles_permisos": [
      "permisos.gestionUsuarios",
      "role administrativo/dev",
      "role dev (crear/eliminar en Desk)"
     ],
     "datos": {
      "firestore": [
       "profiles",
       "usernames",
       "pushTokens",
       "permission_roles"
      ],
      "supabase": [],
      "externos": [
       "Firebase Auth (Admin SDK)"
      ]
     },
     "estados": [],
     "archivos": [
      "src/pages/Administracion/UserHub.jsx",
      "src/pages/Administracion/CreateUserDialog.jsx",
      "src/pages/Administracion/DeleteUserDialog.jsx",
      "src/pages/Administracion/UserBodegasEditor.jsx",
      "src/services/userAdmin.js",
      "functions/userCreateCore.js",
      "(móvil) src/features/users/screens/*"
     ],
     "manual": "usuarios"
    },
    {
     "id": "matriz-permisos",
     "nombre": "Matriz de permisos por roles",
     "plataforma": "desk",
     "rutas_desk": [
      "/administracion/permisos"
     ],
     "pantallas_movil": [],
     "que_hace": "Define roles de permisos (permission_roles) como matriz permiso × rol con permisos por módulo y por botón, marcados MOVIL/DESK/AMBAS. Triggers materializan profiles.permisos = rol + permisosOverrides.",
     "roles_permisos": [
      "role dev"
     ],
     "datos": {
      "firestore": [
       "permission_roles",
       "profiles (permRoleId, permisosOverrides, permisos)"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Administracion/Permisos/PermisosMatrizPage.jsx",
      "src/config/permissionCatalog.js",
      "src/config/permRoles.js",
      "src/services/permissionRoles.js",
      "functions/permRolesCore.js",
      "functions/index.js (permRolesProfileSync, permRolesRoleSync)"
     ],
     "manual": null
    },
    {
     "id": "catalogo-org",
     "nombre": "Países, compañías y almacenes",
     "plataforma": "desk",
     "rutas_desk": [
      "/administracion/paises-almacenes"
     ],
     "pantallas_movil": [],
     "que_hace": "Mantiene el catálogo de tenants (países), compañías y bodegas con su warehouseId de SRO, vía callable orgCatalogAdmin.",
     "roles_permisos": [
      "role dev"
     ],
     "datos": {
      "firestore": [
       "org_tenants",
       "org_companies",
       "org_bodegas"
      ],
      "supabase": [],
      "externos": [
       "SRO warehouseId"
      ]
     },
     "estados": [],
     "archivos": [
      "src/pages/Administracion/OrgCatalogPage.jsx",
      "src/services/orgCatalog.js",
      "src/hooks/useOrgCatalog.js",
      "functions/orgCatalogCore.js"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "comunicacion",
   "nombre": "Comunicación (mensajería, asistente y notificaciones)",
   "descripcion": "Canales de comunicación interna: chat entre usuarios en la app móvil, asistente conversacional en Desk y avisos (push en móvil, centro de notificaciones en Desk).",
   "modulos": [
    {
     "id": "mensajeria",
     "nombre": "Mensajería (chats)",
     "plataforma": "movil",
     "rutas_desk": [],
     "pantallas_movil": [
      "MessagingHome (src/features/mensajeria/screens/MensajeriaScreen.js)",
      "NewChat",
      "Chat"
     ],
     "que_hace": "Chats internos 1 a 1 entre usuarios; disponible para todos sin permiso. Desk no tiene chat humano (el botón flotante abre el asistente).",
     "roles_permisos": [
      "todos los usuarios"
     ],
     "datos": {
      "firestore": [
       "chats/{id}/mensajes"
      ],
      "supabase": [],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "(móvil) src/features/mensajeria/screens/*"
     ],
     "manual": "mensajeria"
    },
    {
     "id": "asistente",
     "nombre": "Asistente AppoloDesk",
     "plataforma": "desk",
     "rutas_desk": [
      "(modal global, botón flotante y Topbar)"
     ],
     "pantallas_movil": [],
     "que_hace": "Modal de chat que envía la consulta a un webhook (VITE_ASSISTANT_WEBHOOK_URL, pensado para n8n) con conocimiento generado de rutas y áreas (scripts/sync-assistant-knowledge.mjs → docs/assistant-knowledge/*.json). El propio texto indica que la conexión a n8n es un paso siguiente.",
     "roles_permisos": [
      "usuario autenticado"
     ],
     "datos": {
      "firestore": [],
      "supabase": [],
      "externos": [
       "n8n (webhook)"
      ]
     },
     "estados": [],
     "archivos": [
      "src/components/ui/AssistantModal.jsx",
      "src/components/ui/FloatingChatButton.jsx",
      "scripts/sync-assistant-knowledge.mjs",
      "docs/assistant-knowledge/"
     ],
     "manual": null
    },
    {
     "id": "notificaciones",
     "nombre": "Notificaciones",
     "plataforma": "ambas",
     "rutas_desk": [
      "(NotificationCenter en Topbar)"
     ],
     "pantallas_movil": [
      "push nativo → navega a la pantalla"
     ],
     "que_hace": "Desk: centro de notificaciones por uid (colección notifications, marcar leído en lote, páginas de 50). Móvil: push Expo al crear aperturas, acciones de descarga/recepción y fallas de checklist.",
     "roles_permisos": [
      "todos"
     ],
     "datos": {
      "firestore": [
       "notifications",
       "pushTokens"
      ],
      "supabase": [],
      "externos": [
       "Expo Push"
      ]
     },
     "estados": [
      "leída / no leída"
     ],
     "archivos": [
      "src/components/notifications/NotificationCenter.jsx",
      "src/services/notifications.js",
      "src/hooks/useNotifications.js",
      "(móvil) src/services/pushTokens.js",
      "(móvil) functions/index.js notify*"
     ],
     "manual": null
    }
   ]
  },
  {
   "id": "dev",
   "nombre": "Desarrollo (herramientas internas)",
   "descripcion": "Herramientas solo para rol dev: sesión Supabase, mantenimiento de datos y configuración de módulos. No es operación de bodega.",
   "modulos": [
    {
     "id": "dev-tools",
     "nombre": "Dev hub, Supabase y configuración de módulos",
     "plataforma": "ambas",
     "rutas_desk": [
      "/dev",
      "/dev/update-supabase",
      "/dev/supabase",
      "/dev/config-modulos"
     ],
     "pantallas_movil": [
      "SupabaseAuth (src/features/desarrollo/screens/SupabaseAuthScreen.js)",
      "CentroActividadDev",
      "MrpTarimasConfig"
     ],
     "que_hace": "Inicio de sesión Supabase (callable asegurarSesionSupabase en Desk), actualización de datos AppOLO en Supabase y acceso a la configuración de Horas extra y MRP.",
     "roles_permisos": [
      "role dev (sin override de administrativo)"
     ],
     "datos": {
      "firestore": [],
      "supabase": [
       "auth Supabase despacho-dev",
       "tablas despacho_dev_*"
      ],
      "externos": []
     },
     "estados": [],
     "archivos": [
      "src/pages/Dev/*",
      "src/contexts/SupabaseAuthContext.jsx",
      "src/services/sesionSupabase.js",
      "(móvil) docs/supabase-auth-desarrollo.md"
     ],
     "manual": null
    }
   ]
  }
 ],
 "procesos": [
  {
   "id": "apertura-descarga",
   "nombre": "Apertura y descarga (recepción de un contenedor)",
   "manual": "apertura",
   "pasos": [
    {
     "n": 1,
     "quien": "Transportista / SRO",
     "plataforma": "movil",
     "pantalla": "(fuera de AppOLO)",
     "accion": "El camión llega con reserva en SRO y queda en patio/andén",
     "dato": "SRO reservations: ARRIVED_PENDING_UNLOAD",
     "sistema_externo": "SRO"
    },
    {
     "n": 2,
     "quien": "Recepción EPA (despachosEPA)",
     "plataforma": "movil",
     "pantalla": "RecepcionTareas",
     "accion": "Ve la reserva del día y crea la apertura de recepción (Configurar → Datos de Apertura → Confirmar)",
     "dato": "aperturasRecepcion / tareas_apertura creadas (en_proceso)",
     "sistema_externo": "SRO (lectura de reservas por warehouseId)"
    },
    {
     "n": 3,
     "quien": "Seguridad (saludOcupacional / segAperturaGestionar)",
     "plataforma": "movil",
     "pantalla": "AdministrarAperturas → Formulario → RS → RF",
     "accion": "Inicia la apertura, llena formulario (DUA, marchamo, aforo), revisión de seguridad y registro fotográfico",
     "dato": "aperturas.estado = en_proceso; fotos en Storage; push notifyAllOnAperturaCreated",
     "sistema_externo": null
    },
    {
     "n": 4,
     "quien": "Seguridad",
     "plataforma": "movil",
     "pantalla": "DetalleApertura",
     "accion": "Finaliza o rechaza la apertura con motivo",
     "dato": "aperturas.estado = finalizada → se crea accion_descarga | rechazada (rechazo{motivo})",
     "sistema_externo": null
    },
    {
     "n": 5,
     "quien": "Operador de recepción (recepcionDescarga)",
     "plataforma": "movil",
     "pantalla": "AccionDetalles",
     "accion": "Inicia la descarga (tipo A granel/Entarimado, bultos)",
     "dato": "accion_descarga.startedAt → En proceso",
     "sistema_externo": "SRO: reserva → UNLOADING (con sesión del usuario desde 9.3.4)"
    },
    {
     "n": 6,
     "quien": "Operador de recepción",
     "plataforma": "movil",
     "pantalla": "AccionDetalles",
     "accion": "Finaliza la descarga",
     "dato": "accion_descarga.completedAt → Completada; totalTime calculado por trigger; dashboard_salud_daily",
     "sistema_externo": "SRO: reserva → DISCHARGED; sroSyncAccionDescarga/sroSyncBarrido corrigen si falló"
    },
    {
     "n": 7,
     "quien": "Operador de recepción (recepcionRecepcion)",
     "plataforma": "movil",
     "pantalla": "AccionRecepcion / AccionRecepcionDetalles",
     "accion": "Registra la recepción (iniciar/finalizar)",
     "dato": "accion_recepcion: Pendiente → En proceso → Completada; push notifyAllOnAccionRecepcionCreated",
     "sistema_externo": "Expo Push"
    },
    {
     "n": 8,
     "quien": "Supervisor / EPA (recepcionReportes, epa)",
     "plataforma": "desk",
     "pantalla": "/recepcion/metricas, /recepcion/reporte-andenes, /epa/aperturas-finalizadas",
     "accion": "Revisa tiempos, reclasifica tipo EPA/Cofersa, exporta Excel",
     "dato": "accion_descarga.tipo (si se corrige)",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "ruta-despacho",
   "nombre": "Ruta del despacho ((New)Despacho → casetilla)",
   "manual": "despacho-ruta",
   "pasos": [
    {
     "n": 1,
     "quien": "Operador de despacho (despachoCrear)",
     "plataforma": "movil",
     "pantalla": "NuevoDespachoDevEPA",
     "accion": "Crea el despacho con placa de contenedor",
     "dato": "despacho_dev_despachos.estado = creado",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Operador de despacho (despachoFotos)",
     "plataforma": "movil",
     "pantalla": "DetalleDespachoDevEPA",
     "accion": "Escanea y fotografía cada tarima en su slot del layout (24 unidades)",
     "dato": "despacho_dev_layout / despacho_dev_fotos; estado en proceso → completo; realtime al tablero Desk y aviso ops3d",
     "sistema_externo": "SRO Proceso 3D (ops-3d-snapshot)"
    },
    {
     "n": 3,
     "quien": "Operador de despacho (despachoChofer)",
     "plataforma": "movil",
     "pantalla": "DetalleDespachoDevEPA / ChoferesDev",
     "accion": "Asigna chofer (cédula con foto, PIN)",
     "dato": "RPC dd_asignar_chofer; despacho_dev_choferes",
     "sistema_externo": null
    },
    {
     "n": 4,
     "quien": "Operador de despacho (despachoFinalizar)",
     "plataforma": "movil",
     "pantalla": "DetalleDespachoDevEPA",
     "accion": "Finaliza el despacho",
     "dato": "RPC dd_finalizar_despacho → finalizado (o chofer_pendiente si no hay chofer); consumo MRP",
     "sistema_externo": "Cloud Function consumeTarimasFromExternalApp (MRP Supabase)"
    },
    {
     "n": 5,
     "quien": "Sistema",
     "plataforma": "movil",
     "pantalla": "DetalleDespachoDevEPA",
     "accion": "Genera la boleta de salida con QR y la comparte al chofer",
     "dato": "RPC dd_generar_boleta → despacho_dev_boletas.estado = pendiente_validacion",
     "sistema_externo": "WhatsApp/correo"
    },
    {
     "n": 6,
     "quien": "Supervisor (despacho)",
     "plataforma": "desk",
     "pantalla": "/despacho/in-progress",
     "accion": "Sigue el kanban y la ocupación de cargas en tiempo real",
     "dato": "lectura despacho_dev_* (realtime)",
     "sistema_externo": null
    },
    {
     "n": 7,
     "quien": "Guarda de casetilla (boletasValidar)",
     "plataforma": "movil",
     "pantalla": "RegistroSalidaHome → ValidarBoleta",
     "accion": "Escanea QR, verifica cédula y 3 preguntas, firma constancia y confirma; o rechaza con motivo",
     "dato": "RPC dd_validar_boleta → despachado | dd_rechazar_boleta → rechazado",
     "sistema_externo": null
    },
    {
     "n": 8,
     "quien": "Supervisor (despachoReporte)",
     "plataforma": "desk",
     "pantalla": "/despacho/reporte",
     "accion": "Consulta y exporta el histórico",
     "dato": "lectura despacho_dev_despachos + Firestore despachos (histórico)",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "ot-mantenimiento",
   "nombre": "Orden de trabajo de mantenimiento",
   "manual": "gestion-ots",
   "pasos": [
    {
     "n": 1,
     "quien": "Cualquier usuario con otsCrear / serviciosGenerales, o falla en checklist",
     "plataforma": "movil",
     "pantalla": "CreatingOT (o /servicios-generales/ordenes-trabajo/crear en Desk)",
     "accion": "Crea la solicitud con equipo, lugar y prioridad",
     "dato": "solicitudesOT.OTState = Solicitada (NroSolicitud SOL-OT-<ts>)",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Sistema (preventivo)",
     "plataforma": "desk",
     "pantalla": "/mantenimiento/ots/programado",
     "accion": "scheduledMaintenanceDailyCheck crea OTs preventivas al vencer",
     "dato": "solicitudesOT (Solicitada)",
     "sistema_externo": null
    },
    {
     "n": 3,
     "quien": "Jefe de mantenimiento (otsGestionar)",
     "plataforma": "desk",
     "pantalla": "/mantenimiento/OTsPage u OTGestion (móvil)",
     "accion": "Asigna responsables y prioridad, inicia la OT y agrega subtareas del catálogo",
     "dato": "OTState = En proceso; solicitudesOT/{id}/subtareas",
     "sistema_externo": null
    },
    {
     "n": 4,
     "quien": "Técnico",
     "plataforma": "movil",
     "pantalla": "OTGestionDetalle / OTProceso",
     "accion": "Ejecuta subtareas con cronómetro hasta completarlas",
     "dato": "subtareas.status = Completada; OTState = En revisión",
     "sistema_externo": null
    },
    {
     "n": 5,
     "quien": "Jefe de mantenimiento (otsFinalizar)",
     "plataforma": "desk",
     "pantalla": "/mantenimiento/ots-solicitud/:id u OTGestionDetalle",
     "accion": "Finaliza con nota o devuelve a En proceso",
     "dato": "OTState = Finalizada (tiempo de respuesta) | En proceso",
     "sistema_externo": null
    },
    {
     "n": 6,
     "quien": "Gerencia",
     "plataforma": "desk",
     "pantalla": "/mantenimiento/ots/dashboard, /mantenimiento/ots/finalizadas",
     "accion": "Analiza métricas y finalizadas",
     "dato": "lectura",
     "sistema_externo": "SRO 3D (bloque maintenance, contrato 1E en diseño)"
    }
   ]
  },
  {
   "id": "checklist-equipos",
   "nombre": "Revisión diaria de equipos",
   "manual": "revision-equipos",
   "pasos": [
    {
     "n": 1,
     "quien": "Operador de montacargas (segEquiposChecklist)",
     "plataforma": "movil",
     "pantalla": "EquiposChecklist",
     "accion": "Elige el equipo o escanea su QR",
     "dato": "lectura equipos",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Operador",
     "plataforma": "movil",
     "pantalla": "EquiposForm",
     "accion": "Responde las 22 preguntas del turno",
     "dato": "checklists_diarias/{equipo}_{día}_{turno} (n/22)",
     "sistema_externo": null
    },
    {
     "n": 3,
     "quien": "Sistema",
     "plataforma": "movil",
     "pantalla": "-",
     "accion": "Si hay falla avisa a Mantenimiento por push",
     "dato": "fallaActiva; notifyMantenimientoOnChecklistFallaCreated",
     "sistema_externo": "Expo Push"
    },
    {
     "n": 4,
     "quien": "Sistema",
     "plataforma": "movil",
     "pantalla": "-",
     "accion": "Cierra turnos 14:30 y 20:00, reinicia 23:59 (CR)",
     "dato": "checklists_diarias finalizados",
     "sistema_externo": null
    },
    {
     "n": 5,
     "quien": "Mantenimiento / Seguridad",
     "plataforma": "desk",
     "pantalla": "/mantenimiento/equipos/:id, /seguridad/metricas",
     "accion": "Revisa historial de fallas y métricas; crea OT si aplica",
     "dato": "solicitudesOT",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "visado",
   "nombre": "Visado de terceros",
   "manual": "salud-ocupacional",
   "pasos": [
    {
     "n": 1,
     "quien": "Seguridad (segVisadosCrear)",
     "plataforma": "desk",
     "pantalla": "/seguridad/visado/generar",
     "accion": "Crea el visado",
     "dato": "visados / visadosPorFirmar status = PENDIENTE",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Colaborador y Representante (segVisadosFirmar)",
     "plataforma": "movil",
     "pantalla": "FirmaVisadosList → FirmaVisados",
     "accion": "Firman en el teléfono",
     "dato": "firma subida (uploadVisadoSignature); status = PARCIAL",
     "sistema_externo": null
    },
    {
     "n": 3,
     "quien": "Seguridad (segVisadosPdf)",
     "plataforma": "desk",
     "pantalla": "/seguridad/visados",
     "accion": "Genera el PDF y lo archiva",
     "dato": "status = FIRMADO, firmado = true, pdfUrl en Storage",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "terceros-ingreso",
   "nombre": "Ingreso de terceros",
   "manual": null,
   "pasos": [
    {
     "n": 1,
     "quien": "Seguridad (segTerceros)",
     "plataforma": "movil",
     "pantalla": "UsuariosTerceros",
     "accion": "Registra al tercero con motivo",
     "dato": "usuariosTerceros.estado = activo",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Seguridad (segGafetes)",
     "plataforma": "movil",
     "pantalla": "UsuariosTerceros",
     "accion": "Envía el gafete QR por correo",
     "dato": "sendTerceroQrBadge / sendTercerosQrBadgesSheet",
     "sistema_externo": "Correo SMTP"
    },
    {
     "n": 3,
     "quien": "Portería (serviciosGenerales)",
     "plataforma": "movil",
     "pantalla": "ValidarIngreso",
     "accion": "Escanea gafete o cédula para verificar",
     "dato": "lectura usuariosTerceros",
     "sistema_externo": null
    },
    {
     "n": 4,
     "quien": "Seguridad",
     "plataforma": "movil",
     "pantalla": "IngresoTerceros",
     "accion": "Registra entrada/salida",
     "dato": "controlTerceros tipo ENTRADA/SALIDA; cierre automático 23:59",
     "sistema_externo": null
    },
    {
     "n": 5,
     "quien": "Seguridad (segMarcas)",
     "plataforma": "desk",
     "pantalla": "/seguridad/control-marcas",
     "accion": "Consulta y exporta marcas",
     "dato": "lectura",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "boleta-manual",
   "nombre": "Boleta de salida manual",
   "manual": "registro-salida",
   "pasos": [
    {
     "n": 1,
     "quien": "Casetilla / despacho (boletasSalida)",
     "plataforma": "movil",
     "pantalla": "RegistroSalidaHome → Generar boleta (o /servicios-generales/boletas-salida)",
     "accion": "Registra chofer con foto de cédula, tipo de vehículo y cargado/vacío",
     "dato": "RPC dd_generar_boleta_manual → pendiente_validacion",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Casetilla",
     "plataforma": "movil",
     "pantalla": "DetalleBoleta",
     "accion": "Comparte el QR",
     "dato": "-",
     "sistema_externo": "WhatsApp/correo"
    },
    {
     "n": 3,
     "quien": "Guarda (boletasValidar / boletasRechazar)",
     "plataforma": "movil",
     "pantalla": "ValidarBoleta",
     "accion": "Valida con checklist y firma o rechaza",
     "dato": "despachado | rechazado",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "horas-extra",
   "nombre": "Horas extra",
   "manual": null,
   "pasos": [
    {
     "n": 1,
     "quien": "Empleado",
     "plataforma": "desk",
     "pantalla": "(reloj BIT2)",
     "accion": "Marca entrada y salida",
     "dato": "dbo.GLogs en SQL Server BIT2",
     "sistema_externo": "BIT2"
    },
    {
     "n": 2,
     "quien": "Sistema",
     "plataforma": "desk",
     "pantalla": "/horas-extra",
     "accion": "bit2-api calcula horas extra por corte",
     "dato": "overtimeApprovals (pending)",
     "sistema_externo": "BIT2 vía bit2-api"
    },
    {
     "n": 3,
     "quien": "Coordinador (heAprobar)",
     "plataforma": "desk",
     "pantalla": "/horas-extra",
     "accion": "Aprueba o rechaza",
     "dato": "approved | rejected",
     "sistema_externo": null
    },
    {
     "n": 4,
     "quien": "Gerencia (horasExtra)",
     "plataforma": "desk",
     "pantalla": "/horas-extra/gerencia",
     "accion": "Valida lo aprobado",
     "dato": "overtime_manager_validated",
     "sistema_externo": null
    },
    {
     "n": 5,
     "quien": "RRHH (heExportar)",
     "plataforma": "desk",
     "pantalla": "/horas-extra/reporte",
     "accion": "Exporta el reporte mensual",
     "dato": "Excel",
     "sistema_externo": null
    }
   ]
  },
  {
   "id": "cofersa",
   "nombre": "Recepción Cofersa (evidencias de factura)",
   "manual": null,
   "pasos": [
    {
     "n": 1,
     "quien": "Recepción (cofersaLotes)",
     "plataforma": "movil",
     "pantalla": "RecepcionCofersa",
     "accion": "Abre lote de facturas",
     "dato": "recepcionCofersa_lotes (abierto)",
     "sistema_externo": null
    },
    {
     "n": 2,
     "quien": "Recepción (cofersaFotos)",
     "plataforma": "movil",
     "pantalla": "RecepcionFacturasDetalle",
     "accion": "Fotografía facturas",
     "dato": "fotos en Storage",
     "sistema_externo": null
    },
    {
     "n": 3,
     "quien": "Recepción (cofersaConsolidar)",
     "plataforma": "movil",
     "pantalla": "RecepcionFacturasConsolidadas",
     "accion": "Consolida y envía por correo",
     "dato": "todos los lotes abiertos de la bodega → cerrado",
     "sistema_externo": "Correo SMTP (consolidarFacturasCofersa)"
    }
   ]
  }
 ],
 "integraciones": [
  {
   "con": "SRO (reservas, Supabase de SRO)",
   "direccion": "ambas",
   "que": "Móvil lee reservations/reservation_statuses/docks/providers para Tareas de Apertura (por warehouseId de la bodega) y cambia el estado de la reserva al iniciar/finalizar descarga (UNLOADING/DISCHARGED) con la sesión del usuario (9.3.4).",
   "donde": "(móvil) src/services/reservasSRO.js, src/constants/supabaseSRO.js"
  },
  {
   "con": "SRO (sincronización servidor)",
   "direccion": "salida",
   "que": "Trigger sroSyncAccionDescarga y barrido programado sroSyncBarrido (cada 10 min, últimos 3 días) re-aplican el avance de estado de reservas según accion_descarga; nunca retroceden ni tocan canceladas. Usa un usuario de servicio SRO.",
   "donde": "functions/sroSyncCore.js, functions/index.js (Desk)"
  },
  {
   "con": "SRO Proceso 3D (Ops 3D)",
   "direccion": "salida",
   "que": "realtime por canal ops3d:<bodega>. Etapa B (recepciones, equipos/OTs según docs/sro-1e-mantenimiento.md) pendiente.",
   "donde": "supabase/functions/ops-3d-snapshot, supabase/migrations/20261103_ops3d_etapa_a.sql, 20261105_ops3d_personal.sql"
  },
  {
   "con": "BIT2 (reloj / horas extra)",
   "direccion": "entrada",
   "que": "Marcas del reloj (dbo.GLogs, view_calculatedAttendance, view_schedules) para horas extra, asistencia y personal en sitio. además callables con mssql directo.",
   "donde": "bit2-api/src/*, src/services/overtimeApi.js, functions/index.js (getOvertimeRecords, decideOvertimeRecord, getOvertimeCoordinators, saveCoordinatorEmails, testSqlConnection)"
  },
  {
   "con": "BIT2 → Supabase AppOLO (personal ops3d)",
   "direccion": "salida",
   "que": "Cada 60 s upsert de personal en sitio en ops3d_personal_dia y notificación ops3d_notify_personal.",
   "donde": "bit2-api/src/ops3dPersonalSync.js"
  },
  {
   "con": "Supabase MRP",
   "direccion": "ambas",
   "que": "Inventario de tarimas e insumos (tablas pallet_* y mrp_*, RPC mrp_*); consumo automático por despacho vía callable consumeTarimasFromExternalApp con respaldo en Supabase.",
   "donde": "src/hooks/mrp, src/services/mrp, functions/mrpDespachoConsumption.js, (móvil) src/features/mrp"
  },
  {
   "con": "Supabase despacho-dev ((New)Despacho y boletas)",
   "direccion": "ambas",
   "que": "Tablas despacho_dev_*, RPC dd_*, bucket de fotos y Realtime; Móvil escribe, Desk lee (tablero/reporte) y gestiona boletas.",
   "donde": "src/services/supabaseDespachoDev.js, src/services/despachoDev/, (móvil) src/services/supabaseDespachoDev.js"
  },
  {
   "con": "n8n asistente",
   "direccion": "salida",
   "que": "Preguntas del asistente Desk enviadas al webhook VITE_ASSISTANT_WEBHOOK_URL con conocimiento generado de rutas; integración marcada como pendiente en el texto del modal.",
   "donde": "src/components/ui/AssistantModal.jsx, scripts/sync-assistant-knowledge.mjs"
  },
  {
   "con": "Gmail SMTP (nodemailer)",
   "direccion": "salida",
   "que": "Desk: etiqueta QR de equipos (sendEquipoQrLabel, log en mail_logs). Móvil: gafetes de terceros, consolidación y reenvío de facturas Cofersa, correo de descarga Cofersa.",
   "donde": "functions/index.js (Desk y móvil)"
  },
  {
   "con": "Expo Push",
   "direccion": "salida",
   "que": "Push al crear aperturas, acciones de descarga y recepción, y fallas de checklist (a Mantenimiento).",
   "donde": "(móvil) functions/index.js notify*, src/services/pushTokens.js"
  },
  {
   "con": "Firebase (Auth, Firestore, Storage, Functions) proyecto oloos-bd",
   "direccion": "ambas",
   "que": "Backend principal compartido por ambas apps; cada repo despliega sus propias Cloud Functions y su firestore.rules al mismo proyecto.",
   "donde": "src/firebase.js, firestore.rules, functions/ (ambos repos)"
  },
  {
   "con": "WhatsApp / correo del dispositivo",
   "direccion": "salida",
   "que": "Compartir QR de boleta y mensajes precargados al chofer; expo-mail-composer para gafetes.",
   "donde": "(móvil) src/features/despacho-dev/screens/*"
  },
  {
   "con": "App Store / Google Play (VersionGate)",
   "direccion": "entrada",
   "que": "checkAppVersion compara la versión mínima y fuerza actualización.",
   "donde": "(móvil) src/hooks/useVersionGuard.js, functions/index.js checkAppVersion"
  },
  {
   "con": "Softland",
   "direccion": "ninguna",
   "que": "Sin integración en código; solo aparece en imágenes/textos de AdministracionHub, AreasTrabajoHubPage y MRPCatalogosPage.",
   "donde": "-"
  },
  {
   "con": "eFlow",
   "direccion": "ninguna",
   "que": "Sin integración en código; solo menciones/imágenes.",
   "donde": "-"
  }
 ],
 "permisos": [
  {
   "clave": "despacho",
   "que_habilita": "Área Despacho (tablero, reporte) y (New)Despacho móvil"
  },
  {
   "clave": "despachoCrear / despachoEditar / despachoFotos / despachoChofer / despachoFinalizar / despachoReabrir / despachoEliminar / despachoMrpReintentar",
   "que_habilita": "Acciones por botón en (New)Despacho móvil"
  },
  {
   "clave": "despachoCargaRealtime / despachoReporte / despachoExportar",
   "que_habilita": "Cargas en tiempo real, reporte y export en Desk"
  },
  {
   "clave": "recepcion",
   "que_habilita": "Recepción operativa (acciones de descarga y recepción)"
  },
  {
   "clave": "recepcionAperturaCrear / recepcionDescarga / recepcionDescargaDesk / recepcionRecepcion / recepcionEliminar / recepcionExportar",
   "que_habilita": "Acciones por botón de Recepción (crear apertura, controlar descarga en móvil/Desk, recepción, eliminar, exportar)"
  },
  {
   "clave": "recepcionReportes",
   "que_habilita": "Reportes de descarga, de recepción y por andén"
  },
  {
   "clave": "canRecepcionCofersa",
   "que_habilita": "Recepción Cofersa y acceso a acciones/reportes de recepción"
  },
  {
   "clave": "cofersaLotes / cofersaFotos / cofersaConsolidar",
   "que_habilita": "Lotes, fotos y consolidación Cofersa (móvil)"
  },
  {
   "clave": "despachosEPA",
   "que_habilita": "Recepción EPA (tareas y aperturas de recepción), acceso a recepción y área EPA"
  },
  {
   "clave": "epa",
   "que_habilita": "Panel EPA y aperturas finalizadas EPA"
  },
  {
   "clave": "saludOcupacional",
   "que_habilita": "Toda el área Seguridad: aperturas, marcas, terceros, visados, reportes y documentación"
  },
  {
   "clave": "segAperturaCrear / segAperturaGestionar / segAperturaRechazar / segAperturaEliminar",
   "que_habilita": "Acciones sobre aperturas"
  },
  {
   "clave": "segMarcas / segTerceros / segGafetes",
   "que_habilita": "Control de marcas (Desk), alta de terceros y envío de gafetes (móvil)"
  },
  {
   "clave": "segVisadosCrear / segVisadosFirmar / segVisadosPdf",
   "que_habilita": "Crear visado y PDF (Desk), firmar (móvil)"
  },
  {
   "clave": "segExportar",
   "que_habilita": "Exportaciones de Seguridad"
  },
  {
   "clave": "segEquiposChecklist",
   "que_habilita": "Revisión diaria de equipos (móvil)"
  },
  {
   "clave": "documentacion",
   "que_habilita": "Biblioteca de documentos"
  },
  {
   "clave": "mantenimiento",
   "que_habilita": "Acceso total a equipos y OTs"
  },
  {
   "clave": "equiposCrear / equiposEditar / equiposQr",
   "que_habilita": "Alta, edición y envío de QR de equipos (Desk)"
  },
  {
   "clave": "otsVer / otsCrear / otsGestionar / otsFinalizar / otsEliminar / otsProgramado",
   "que_habilita": "Consultar, crear, gestionar (estados, responsables, subtareas, cronómetros), cerrar, eliminar OTs y crear mantenimientos programados"
  },
  {
   "clave": "serviciosGenerales",
   "que_habilita": "OTs de Servicios Generales y Validar ingreso"
  },
  {
   "clave": "boletasSalida / boletasValidar / boletasRechazar",
   "que_habilita": "Crear/consultar boletas, validarlas con checklist y firma, rechazarlas"
  },
  {
   "clave": "pesajeTarimas / pesajeRegistrar",
   "que_habilita": "Consulta y registro de pesajes de tarimas"
  },
  {
   "clave": "zonaFranca / zoneFranca",
   "que_habilita": "Claves legadas aceptadas por firestore.rules (dos grafías); sin uso funcional claro"
  },
  {
   "clave": "mrpTarimas",
   "que_habilita": "Entrada a MRP Tarimas (dashboard, inventario, historial, descartes, catálogos)"
  },
  {
   "clave": "mrpInsumos / mrpInsumosMovimientos",
   "que_habilita": "Sección Insumos y sus movimientos"
  },
  {
   "clave": "mrpAjustes / mrpTraslados",
   "que_habilita": "Registrar ajustes y traslados (sin ellos es solo lectura)"
  },
  {
   "clave": "mrpCatalogos / mrpExportar",
   "que_habilita": "Editar catálogos y exportar"
  },
  {
   "clave": "mrpMovil",
   "que_habilita": "MRP en la app móvil"
  },
  {
   "clave": "horasExtra",
   "que_habilita": "Módulo de horas extra (además requiere role administrativo/dev)"
  },
  {
   "clave": "heAprobar / heUsuarios / heExportar",
   "que_habilita": "Aprobar, administrar usuarios y exportar horas extra"
  },
  {
   "clave": "gestionUsuarios",
   "que_habilita": "Administrar roles, tenant, company, bodegas y permisos de usuarios"
  },
  {
   "clave": "epaAdmin (bandera de perfil, no permiso)",
   "que_habilita": "Restringe al usuario a EPA (+ MRP limitado); no da override de rol"
  }
 ],
 "roles": [
  {
   "rol": "dev",
   "alcance": "Acceso completo, incluye herramientas Dev, Matriz de permisos, catálogo de países/almacenes, crear/eliminar usuarios, configuración MRP/Horas extra, Centro de Actividad y despacho anterior."
  },
  {
   "rol": "administrativo",
   "alcance": "Override general de permisos (isAdminRequester) en ambas apps, área Administración y Horas extra; no incluye rutas con adminOverride:false (Dev, Matriz, catálogo org)."
  },
  {
   "rol": "operativo",
   "alcance": "Solo los módulos y botones marcados en profile.permisos (materializado desde permission_roles + permisosOverrides)."
  },
  {
   "rol": "epaAdmin (bandera)",
   "alcance": "Perfil restringido a EPA y detalle de aperturas, más MRP Tarimas limitado (Dashboard, Inventario, Movimientos) si tiene mrpTarimas; lista de UIDs en epaOnlyUids.js."
  },
  {
   "rol": "roles de permisos (permission_roles)",
   "alcance": "Plantillas de permisos asignadas con profiles.permRoleId; los triggers calculan profiles.permisos. Perfiles sin rol quedan en modo legado."
  }
 ],
 "tenants": "Cada documento de negocio lleva tenantId (país) y company; las reglas Firestore exigen que coincidan con el perfil del solicitante (sameTenantScopeData; bodega opcional en Fase 1, la Fase 2 sameTenantFullScopeData con bodega obligatoria está comentada esperando backfill). El cliente filtra además con src/utils/dataScope.js (deja pasar docs legados sin tenant). Valores aceptados: tenantId ∈ {CR, VNZ}, company = OLO. Bodegas en código (src/config/bodegas.js y móvil src/constants/bodegas.js), id <tenant>-<company>-<CLAVE>, cada una con warehouseId de SRO: CR-OLO-CLIRO (CLIRO, default CR), CR-OLO-ELCOCO (El Coco), VNZ-OLO-SANDIEGO (San Diego), VNZ-OLO-MICHELENA (Michelena). El perfil guarda bodegaId, bodegaNombre y bodegaIds; Desk cambia de bodega con BodegaSwitcher y guarda una copia en localStorage appolo_profile (fuente paralela al perfil Firestore). Catálogo editable en org_tenants/org_companies/org_bodegas. 'Región' = tenantId (pantalla /config-region). Ops3D mapea almacén SRO → bodega y el personal en sitio solo existe para OLO.",
 "glosario": [
  {
   "termino": "AppOLO / AppOLO Desk",
   "significado": "App móvil de piso / consola web de supervisión y administración"
  },
  {
   "termino": "EPA",
   "significado": "Cliente principal en CLIRO; da nombre a los flujos Despacho EPA, Recepción EPA y al panel EPA (perfil epaAdmin)"
  },
  {
   "termino": "Cofersa",
   "significado": "Proveedor con flujo propio de evidencias de factura por lote; en reportes, toda descarga no EPA cuenta como Cofersa"
  },
  {
   "termino": "CLIRO / El Coco / San Diego / Michelena",
   "significado": "Bodegas (CR y VNZ)"
  },
  {
   "termino": "Tenant",
   "significado": "País (CR o VNZ); junto con company y bodega define el alcance de datos"
  },
  {
   "termino": "SRO",
   "significado": "Sistema externo de reservas, patio y andenes (Supabase propio); también dibuja la escena 3D (Proceso 3D)"
  },
  {
   "termino": "Reserva",
   "significado": "Cita del camión en SRO con estados ARRIVED_PENDING_UNLOAD, IN_PROGRESS, PENDING_DISCHARGE, UNLOADING, DISCHARGED"
  },
  {
   "termino": "Apertura",
   "significado": "Revisión de seguridad del contenedor antes de descargar (formulario, RS, RF)"
  },
  {
   "termino": "Tarea de apertura",
   "significado": "Apertura de recepción generada desde una reserva SRO (tareas_apertura)"
  },
  {
   "termino": "Form / RS / RF",
   "significado": "Formulario de apertura / Revisión de Seguridad (7 puntos) / Registro Fotográfico"
  },
  {
   "termino": "Proveedor Nacional / Zona Franca / Nacionalizados",
   "significado": "Tipos de apertura según origen aduanero de la carga"
  },
  {
   "termino": "DUA",
   "significado": "Declaración Única Aduanera; 'Estado aforo' y 'levante' vienen de aduana"
  },
  {
   "termino": "Marchamo",
   "significado": "Sello del contenedor"
  },
  {
   "termino": "Traslado",
   "significado": "Descarga sin apertura"
  },
  {
   "termino": "Acción de descarga / de recepción",
   "significado": "Registro con cronómetro de la descarga en andén y de la recepción posterior"
  },
  {
   "termino": "Andén",
   "significado": "Puerta de carga/descarga (p. ej. P11–P16)"
  },
  {
   "termino": "(New)Despacho / ND / Despacho Dev",
   "significado": "Despacho nuevo sobre Supabase (tablas despacho_dev_*), reemplaza al despacho anterior en Firestore"
  },
  {
   "termino": "Slot / layout",
   "significado": "Posiciones de tarima en el camión (24 unidades; tarima S=1, D=2)"
  },
  {
   "termino": "Tarima S / D",
   "significado": "Sencilla / Doble-Triple-Cuádruple (artículos A0001 / A0002)"
  },
  {
   "termino": "Chofer pendiente",
   "significado": "Despacho finalizado sin chofer asignado; no genera boleta"
  },
  {
   "termino": "Boleta de salida (BS)",
   "significado": "Documento con QR (BS-000043) que autoriza la salida del camión, validado en casetilla"
  },
  {
   "termino": "Casetilla",
   "significado": "Garita de salida donde se valida la boleta"
  },
  {
   "termino": "OT",
   "significado": "Orden de trabajo (SOL-OT-<timestamp>), correctiva o preventiva"
  },
  {
   "termino": "Mantenimiento programado",
   "significado": "Plan preventivo que genera OTs automáticamente"
  },
  {
   "termino": "Checklist diario / Revisión de equipos",
   "significado": "22 preguntas por equipo y turno (Mañana/Tarde)"
  },
  {
   "termino": "Terceros",
   "significado": "Contratistas y visitas; reciben gafete QR"
  },
  {
   "termino": "Visado",
   "significado": "Documento VIS-… firmado por Colaborador y Representante; PDF final"
  },
  {
   "termino": "SSO / S.S.O / SO",
   "significado": "Salud y Seguridad Ocupacional; hoy área 'Seguridad' en Desk"
  },
  {
   "termino": "MRP Tarimas",
   "significado": "Inventario de tarimas e insumos de reparación (Supabase)"
  },
  {
   "termino": "BOM",
   "significado": "Receta de insumos para reparar/armar tarimas"
  },
  {
   "termino": "BIT2",
   "significado": "Sistema de reloj marcador (SQL Server) fuente de horas extra y personal en sitio"
  },
  {
   "termino": "Ops 3D / Proceso 3D",
   "significado": "Vista 3D de SRO alimentada por ops-3d-snapshot"
  },
  {
   "termino": "epaAdmin",
   "significado": "Bandera de perfil que restringe al usuario a EPA"
  },
  {
   "termino": "Pesaje / Zona Franca",
   "significado": "Registro de pesos de tarimas (pesajes)"
  },
  {
   "termino": "dashboard_salud_daily",
   "significado": "Agregados diarios de aperturas/descargas/checklists para reportes"
  }
 ],
 "notas": [
  "Ramas: el Desk revisado está en feat/ops3d-snapshot (no en main); toda la parte Ops 3D (Edge Function ops-3d-snapshot, personal BIT2) vive en esa rama. El móvil está en feat/ots-gestion-movil (9.3.1–9.3.5 sobre main: gestión de OTs en móvil, permisos por botón según matriz Desk, sesión SRO al cambiar reserva, fix de fotos RF guardadas como ruta local).",
  "Diferencias Desk vs móvil: solo Desk → tablero en tiempo real y reporte de despachos, reportes de recepción/andén, control de marcas, crear visado y PDF, documentación, mantenimiento programado y dashboard OTs, crear/editar equipos y QR, pesaje de tarimas, MRP completo (ajustes, traslados, catálogos), horas extra, matriz de permisos, catálogo org, panel EPA, asistente y centro de notificaciones. Solo móvil → crear/operar (New)Despacho, fotos y choferes, tareas de apertura desde SRO, formularios RS/RF, acción de recepción operativa, Cofersa, checklist de equipos, terceros y gafetes, firma de visados, MRP móvil (consumo/BOM), mensajería y push.",
  "Próximamente / stubs: área Salud Ocupacional en Desk (comingSoon, sin Route); /seguridad/equipos renderiza solo un div 'Revisión de equipos'; ControlTerceros no tiene página Desk aunque existe services/controlTerceros.js; Ops 3D etapa B (recepciones y equipos/OTs) pendiente; asistente n8n marcado como paso siguiente.",
  "Horas extra, Administración y Dev sí usan RequireRole.",
  "Dos despachos conviven: Firestore despachos (anterior, histórico hasta 13/08/2026) y Supabase despacho_dev_* (actual). El prefijo 'dev' está en tablas de producción y las boletas en Desk exigen un login Supabase aparte (/dev/supabase).",
  "Dos repos despliegan Cloud Functions y firestore.rules al mismo proyecto oloos-bd (Desk: sendEquipoQrLabel, MRP, horas extra, SRO sync, permRoles, usuarios; móvil: push, checklists, dashboard_salud, Cofersa, terceros, visados, checkAppVersion). Un deploy completo desde un repo puede proponer borrar las funciones del otro; ambos firestore.rules (~95–105 KB) deben mantenerse alineados.",
  "accion_descarga no persiste un estado en Desk (se calcula de startedAt/completedAt y del legado completeAt) mientras el móvil usa en_proceso/completada; estados con mayúsculas mixtas en OTs (Solicitada/Pendiente), aperturas y visados; constantes OT_STATE_* duplicadas en 5 archivos.",
  "Archivos monolíticos: MetricasDescarga.jsx (~9.000 líneas), OTsPage.jsx (>3.200), AreasTrabajoHubPage.jsx (~2.760), DocumentacionPage.jsx (~2.600).",
  "Móvil: package.json en 1.0.0 frente a 9.3.5 en app.json; no hay OTA (solo VersionGate); CLEANUP_REPORT.md lista código muerto aún presente (_fix_imports.js, _migrate_components.js, services/firebaseNative.js, services/offlineQueue.js).",
  "Documentación desactualizada en Desk: CLAUDE.md dice que Topbar.jsx tiene un array AREAS a mantener, pero el sidebar ahora se alimenta de getVisibleAreas() en workAreas.jsx (AreasSidebar.jsx). CLAUDE.md lista solo una Cloud Function (sendEquipoQrLabel) cuando hay más de 15. AI_CONTEXT.md no menciona Supabase/MRP/Ops3D.",
  "Contraste con el manual (manuales.html, móvil 9.3.3 commit ea5cc2b): el código ya está en 9.3.5; el manual se basa en 9.3.3, faltan los cambios 9.3.4 (sesión de usuario al cambiar reserva SRO) y 9.3.5 (fix de fotos RF).",
  "Contraste con el manual: el manual trata Revisión de equipos como módulo de Salud Ocupacional móvil (correcto en móvil), pero en Desk /seguridad/equipos es un placeholder vacío; no hay versión Desk.",
  "Contraste con el manual: el manual dice que el reporte de despachos/Despacho anterior lee Firestore; el código Desk del reporte combina Supabase despacho_dev_despachos con el histórico Firestore anterior al 13/08/2026.",
  "Contraste con el manual: el manual indica estados OT Solicitada → En proceso → En revisión → Finalizada con 'finalizadas solo en Desk'; desde 9.3.1 (rama feat/ots-gestion-movil) el móvil también finaliza con nota, devuelve a proceso y elimina (OTGestion/OTGestionDetalle), por lo que el manual 9.3.3 debería reflejarlo si se basó en main.",
  "Contraste con el manual: los estados de reserva PENDING_DISCHARGE y DISCHARGED se piden 'confirmar con SRO'; el código servidor (sroSyncCore.js) solo avanza a UNLOADING y DISCHARGED, coherente con el manual.",
  "Contraste con el manual: el manual cita Mensajería como módulo general; en Desk no existe chat humano (el botón flotante de chat abre el asistente), solo en móvil.",
  "Contraste con el manual: el manual menciona Recepción 'Acciones de Recepción' en móvil; en Desk solo hay reporte (/recepcion/metricas-recepcion), sin operación.",
  "Contraste con el manual: bugs que el manual reporta y que siguen visibles en los textos del código según los agentes no se re-verificaron línea por línea (Duración '—' en tiempos de apertura, 'Marcar Activa' guarda fallaActiva false, 'Revisión Diaria (próximamente)' ya funciona, 'Visados · Consultar y exportar' solo firma, 'Buscar Fotos · Filtrá por tienda' no filtra, Validar ingreso no revisa bloqueo, Crear OT sin error al fallar, Mensajería no refresca). Tratarlos como pendientes de confirmar.",
  "Contraste con el manual: permisos de Despacho, Cofersa, OTs, MRP y Seguridad citados por el manual coinciden con validPermisosMap de firestore.rules; el manual no menciona despachoCargaRealtime/despachoReporte/despachoExportar, recepcionDescargaDesk, equiposCrear/Editar/Qr, pesajeRegistrar ni heAprobar/heUsuarios/heExportar (son de Desk).",
  "Contraste con el manual: el manual no documenta módulos solo-Desk (Horas extra, Pesaje/Zona Franca, MRP Desk completo, Documentación, Matriz de permisos, Ops 3D); su foco es AppOLO móvil en CLIRO.",
  "Huérfanas/legado: profiles, tracking-event-photos, tracking_number_seq, generate_tracking_number, handle_new_user_profile y update_updated_at_column vienen de una plantilla TMS y no se usan en el repo.",
  "src/pages/Dev/UpdateSupabasePage.jsx hace upsert en la tabla acciones_descarga, que NO existe en esta base (la equivalente es recepcion_dev_acciones_descarga): pantalla rota/obsoleta.",
  "Desfase repo↔vivo: supabase/*.sql definen pallet_brands, pallet_stores, pallet_inventory, pallet_movements y pallet_discards que ya no existen (reemplazadas por *_articulo y pallet_tiendas). Las tablas despacho_dev_*, recepcion_dev_*, mantenimiento_dev_*, app_perfiles y profiles no tienen DDL en este repo (se crearon desde el repo móvil/otras migraciones; los comentarios citan una migración 006 externa).",
  "despacho_dev_actividad es un log compartido por Despacho, Boletas y Mantenimiento (columna modulo); las variantes por parámetro de boletas (sin uso) insertan columnas boleta_id/created_by que no existen en la tabla y lo silencian con exception when others: esos eventos nunca se registran.",
  "Tablas vacías: mrp_boms y mrp_bom_insumos (0 filas). mrp_insumos solo 4.",
  "Las tablas de Recepción Dev y Mantenimiento Dev están en Supabase pero ningún archivo de AppOLO Desk las consulta (en Desk esos módulos siguen en Firestore o no existen); solo las usa la app móvil.",
  "El cron mrp-despachos-respaldo cada 5 min reintenta descontar del MRP despachos finalizados cuyo consumo desde el cliente falló (respaldo del servidor).",
  "La tabla despacho_dev_usuarios_scope y el signUp con scope son la vía vieja; la vía actual es app_perfiles + puente Firebase.",
  "Docs legacy sin tenantId/company/bodegaId en la muestra: profiles (tenantId 19/30, permisos 15/30), pesajes (tenantId 5/30), controlTerceros (tenantId 4/30), despachos/{id}/fotos (bodegaId 6/30). checklists_diarias, subtaskList, chats y overtime_* no tienen tenantId. sameTenantScopeData deja pasar docs sin bodegaId (FASE 1 de backfill; FASE 2 comentada en las reglas).",
  "Colecciones solo-Admin SDK (sin regla, clientes denegados): appConfig, app_config, mail_logs, overtimeApprovals, profiles_deleted; dashboard_salud_daily es de solo lectura para clientes.",
  "La copia vieja OLOso no usa accion_recepcion, subtaskList ni mrpTarimasConfig.",
  "Dos colecciones de configuración con nombre parecido: appConfig (Desk/bit2-api) y app_config (móvil, versión de la app).",
  "firestore.rules difiere entre repos: Desk (2633 líneas) es superconjunto de móvil (2380); solo Desk tiene permission_roles, notifications y overtimeConfig/managers. Ambos repos despliegan reglas e índices al mismo proyecto: un deploy desde móvil quitaría esas reglas. firestore.indexes.json: Desk 4 índices, móvil 20 (no se solapan). Cloud Functions: ambos repos usan el codebase \"default\", un deploy de uno propone borrar las funciones del otro.",
  "Horas extra existe dos veces: bit2-api (con requireAuth/requireRole) y callables de Desk getOvertimeRecords/decideOvertimeRecord/getOvertimeCoordinators/saveCoordinatorEmails sin control de auth/rol; ambas escriben overtimeApprovals y appConfig/overtimeCoordinatorEmails.",
  "Desk usa Firestore para SSO/OT/Horas extra/usuarios/documentación y Supabase para MRP, pallets, despacho_dev y catálogo org; móvil usa Firestore para casi todo y Supabase solo para SRO y despacho-dev.",
  "notifyAllOnAperturaCreated (móvil) escucha aperturasRecepcion mientras el resto de triggers de apertura usan aperturas.",
  "docs de subcolecciones = count() de collectionGroup por nombre. Campos = unión sobre una muestra de hasta 30 docs (subcolecciones: hasta 30 docs de hasta 8 padres); un campo con \"presente en x/30\" falta en parte de los docs.",
  "Desk escaneado en su rama actual feat/ops3d-snapshot (no se cambió de rama por ser solo lectura); móvil en feat/ots-gestion-movil. El escaneo de código detecta collection()/doc() con literales o constantes del mismo archivo; rutas armadas dinámicamente pueden faltar en desk/movil."
 ],
 "funciones": {
  "cloud": [
   {
    "nombre": "sendEquipoQrLabel",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Genera el QR del cÃ³digo de un equipo y lo envÃ­a por correo (etiqueta doble) a la direcciÃ³n indicada; requiere permiso de mantenimiento y mismo tenant/company. Deja auditorÃ­a en mail_logs.",
    "lee": [
     "profiles",
     "equipos"
    ],
    "escribe": [
     "mail_logs"
    ],
    "externos": [
     "SMTP Gmail (nodemailer, smtp.gmail.com:465)"
    ]
   },
   {
    "nombre": "consumeTarimasFromExternalApp",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Consume tarimas en el MRP (almacÃ©n â†’ tienda) vÃ­a RPC de Supabase con idempotencia por externalEventId; sin permiso MRP solo permite el consumo exacto de un despacho finalizado validado contra Supabase.",
    "lee": [
     "profiles"
    ],
    "escribe": [],
    "externos": [
     "Supabase PostgREST (select despacho_dev_despachos, despacho_dev_mrp_tarimas_config; rpc mrp_consume_tarimas_external)"
    ]
   },
   {
    "nombre": "testSqlConnection",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "FunciÃ³n de diagnÃ³stico: conecta a SQL Server (BD Bit2) y devuelve las 20 marcas de asistencia mÃ¡s recientes con horas extra. Sin control de autenticaciÃ³n.",
    "lee": [],
    "escribe": [],
    "externos": [
     "SQL Server (mssql) Bit2.dbo.view_calculatedAttendance"
    ]
   },
   {
    "nombre": "getOvertimeRecords",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Lee marcas con horas extra (y fines de semana) desde SQL Server Bit2, calcula horas extra de empresa, las combina con aprobaciones guardadas y filtra por coordinador segÃºn el correo del solicitante (dev ve todo). Chequeo de auth comentado (TODO).",
    "lee": [
     "profiles",
     "appConfig/overtimeCoordinatorEmails",
     "overtimeApprovals"
    ],
    "escribe": [],
    "externos": [
     "SQL Server (mssql) dbo.view_calculatedAttendance, dbo.view_schedules"
    ]
   },
   {
    "nombre": "decideOvertimeRecord",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Guarda la decisiÃ³n (approved/rejected) y nota de un registro de horas extra en overtimeApprovals/{attendanceId}. Sin chequeo de auth (usa 'local-test' si no hay usuario).",
    "lee": [],
    "escribe": [
     "overtimeApprovals"
    ],
    "externos": []
   },
   {
    "nombre": "getOvertimeCoordinators",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Lista los coordinadores (nameGroup) distintos de la vista de asistencia de Bit2 y les une el correo configurado en Firestore. Sin chequeo de auth.",
    "lee": [
     "appConfig/overtimeCoordinatorEmails"
    ],
    "escribe": [],
    "externos": [
     "SQL Server (mssql) dbo.view_calculatedAttendance"
    ]
   },
   {
    "nombre": "saveCoordinatorEmails",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Guarda el mapeo coordinador â†’ correo usado para filtrar aprobaciones de horas extra. Sin chequeo de auth ni de rol.",
    "lee": [],
    "escribe": [
     "appConfig/overtimeCoordinatorEmails"
    ],
    "externos": []
   },
   {
    "nombre": "scheduledMaintenanceDailyCheck",
    "repo": "Desk",
    "tipo": "scheduled",
    "que_hace": "Ciclo diario de mantenimiento programado: pasa OTs programadas vencidas de Â«SolicitadaÂ» a Â«En procesoÂ» y crea avisos idempotentes de proximidad (15/7/1 dÃ­as) y resumen mensual.",
    "lee": [
     "solicitudesOT",
     "profiles"
    ],
    "escribe": [
     "solicitudesOT",
     "notifications"
    ],
    "externos": []
   },
   {
    "nombre": "runScheduledMaintenanceNow",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Disparo manual (solo administrativo/dev) del mismo ciclo de mantenimiento programado.",
    "lee": [
     "profiles",
     "solicitudesOT"
    ],
    "escribe": [
     "solicitudesOT",
     "notifications"
    ],
    "externos": []
   },
   {
    "nombre": "orgCatalogAdmin",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": null,
    "lee": [
     "profiles"
    ],
    "escribe": [],
    "externos": [
     "Supabase PostgREST (POST/PATCH org_tenants, org_companies, org_bodegas)"
    ]
   },
   {
    "nombre": "adminDeleteUser",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": null,
    "lee": [
     "profiles",
     "usernames",
     "pushTokens"
    ],
    "escribe": [
     "profiles_deleted",
     "profiles (recursiveDelete, incl. subcolecciones prefs/pushTokens)",
     "usernames (delete)",
     "pushTokens (delete)"
    ],
    "externos": [
     "Firebase Auth (getUser/deleteUser)"
    ]
   },
   {
    "nombre": "adminCreateUser",
    "repo": "Desk",
    "tipo": "callable",
    "que_hace": "Crea un usuario desde Desk (solo dev): cuenta Auth con contraseÃ±a temporal, profiles/{uid} con rol/permisos/bodegas (paÃ­s y compaÃ±Ã­a derivados de org_bodegas en Supabase) y usernames/{username}; opcionalmente envÃ­a correo de bienvenida con link de contraseÃ±a.",
    "lee": [
     "profiles",
     "usernames"
    ],
    "escribe": [
     "profiles",
     "usernames"
    ],
    "externos": [
     "Supabase PostgREST (select org_bodegas)",
     "SMTP Gmail (nodemailer)"
    ]
   },
   {
    "nombre": "permRolesProfileSync",
    "repo": "Desk",
    "tipo": "onWrite",
    "que_hace": "Trigger onDocumentWritten en profiles/{uid}: si el perfil tiene permRoleId, recalcula permisos efectivos (rol + excepciones) y los materializa en el mismo perfil (permisos, permisosOverrides, permisosSync).",
    "lee": [
     "profiles",
     "permission_roles"
    ],
    "escribe": [
     "profiles"
    ],
    "externos": []
   },
   {
    "nombre": "permRolesRoleSync",
    "repo": "Desk",
    "tipo": "onWrite",
    "que_hace": "Trigger onDocumentWritten en permission_roles/{roleId}: cuando cambian los permisos de un rol, propaga el efectivo a todos los perfiles con ese permRoleId conservando excepciones.",
    "lee": [
     "permission_roles",
     "profiles"
    ],
    "escribe": [
     "profiles"
    ],
    "externos": []
   },
   {
    "nombre": "sroSyncAccionDescarga",
    "repo": "Desk",
    "tipo": "onWrite",
    "que_hace": "Trigger onDocumentWritten en accion_descarga/{accionId}: al iniciar/finalizar una descarga con reservaId, asegura el estado de la reserva en SRO (respaldo server-side de la llamada que ya hace la app mÃ³vil).",
    "lee": [
     "accion_descarga"
    ],
    "escribe": [],
    "externos": [
     "rest/v1 reservation_statuses, reservations GET/PATCH status_id)"
    ]
   },
   {
    "nombre": "sroSyncBarrido",
    "repo": "Desk",
    "tipo": "scheduled",
    "que_hace": "Barrido cada 10 minutos de las descargas de los Ãºltimos 3 dÃ­as cuyo estado de reserva en SRO quedÃ³ atrasado, y lo corrige.",
    "lee": [
     "accion_descarga"
    ],
    "escribe": [],
    "externos": [
     "SRO (Supabase de SRO: reservation_statuses, reservations PATCH)"
    ]
   },
   {
    "nombre": "deleteUserAuth",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Elimina (solo dev) la cuenta de Firebase Auth de un usuario y borra su profiles/{uid}.",
    "lee": [
     "profiles"
    ],
    "escribe": [
     "profiles (delete)"
    ],
    "externos": [
     "Firebase Auth (deleteUser)"
    ]
   },
   {
    "nombre": "consolidarFacturasCofersa",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Cierra (consolida) los lotes abiertos de recepciÃ³n de facturas Cofersa de la bodega del usuario y envÃ­a un correo con el detalle y las fotos de facturas adjuntas descargadas de Storage.",
    "lee": [
     "profiles",
     "recepcionCofersa_lotes"
    ],
    "escribe": [
     "recepcionCofersa_lotes"
    ],
    "externos": [
     "Cloud Storage (bucket por defecto, descarga fotos recepcionCofersa/...)",
     "SMTP Gmail (nodemailer)"
    ]
   },
   {
    "nombre": "notifyAllOnAperturaCreated",
    "repo": "Móvil",
    "tipo": "onCreate",
    "que_hace": null,
    "lee": [
     "profiles",
     "pushTokens"
    ],
    "escribe": [],
    "externos": [
     "Expo Push API (exp.host/--/api/v2/push/send)"
    ]
   },
   {
    "nombre": "notifyMantenimientoOnChecklistFallaCreated",
    "repo": "Móvil",
    "tipo": "onCreate",
    "que_hace": "Trigger onDocumentCreated en checklists_diarias/{checkId}: si la revisiÃ³n diaria trae fallas, envÃ­a push Expo a usuarios activos con permiso de mantenimiento de esa bodega.",
    "lee": [
     "profiles",
     "pushTokens"
    ],
    "escribe": [],
    "externos": [
     "Expo Push API (exp.host)"
    ]
   },
   {
    "nombre": "notifyAllOnAccionDescargaCreated",
    "repo": "Móvil",
    "tipo": "onCreate",
    "que_hace": "Trigger onDocumentCreated en accion_descarga/{accionId}: envÃ­a push Expo 'AcciÃ³n de descarga' (proveedor/andÃ©n) a los usuarios de la bodega.",
    "lee": [
     "profiles",
     "pushTokens"
    ],
    "escribe": [],
    "externos": [
     "Expo Push API (exp.host)"
    ]
   },
   {
    "nombre": "notifyAllOnAccionRecepcionCreated",
    "repo": "Móvil",
    "tipo": "onCreate",
    "que_hace": "Trigger onDocumentCreated en accion_recepcion/{accionId}: envÃ­a push Expo 'AcciÃ³n de recepciÃ³n' a los usuarios de la bodega.",
    "lee": [
     "profiles",
     "pushTokens"
    ],
    "escribe": [],
    "externos": [
     "Expo Push API (exp.host)"
    ]
   },
   {
    "nombre": "checkAppVersion",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Compara la versiÃ³n de la app mÃ³vil (android/ios) con la mÃ­nima configurada y devuelve si se permite el uso, forzar actualizaciÃ³n y URL de tienda. Sin chequeo de auth.",
    "lee": [
     "app_config/version"
    ],
    "escribe": [],
    "externos": []
   },
   {
    "nombre": "aperturaCalcularTiempoEnProceso",
    "repo": "Móvil",
    "tipo": "onUpdate",
    "que_hace": "Trigger onDocumentUpdated en aperturas/{apId}: al cerrarse la apertura (tiempoCerrada), calcula y guarda el tiempo en proceso (ms, min, texto) de forma idempotente.",
    "lee": [
     "aperturas"
    ],
    "escribe": [
     "aperturas"
    ],
    "externos": []
   },
   {
    "nombre": "accionDescargaCalcularTotalTime",
    "repo": "Móvil",
    "tipo": "onUpdate",
    "que_hace": "Trigger onDocumentUpdated en accion_descarga/{accionId}: al completarse la descarga (completedAt), calcula y guarda totalTimeMs/Min/Txt.",
    "lee": [
     "accion_descarga"
    ],
    "escribe": [
     "accion_descarga"
    ],
    "externos": []
   },
   {
    "nombre": "emailDescargaCofersaOnUpdate",
    "repo": "Móvil",
    "tipo": "onUpdate",
    "que_hace": "Trigger onDocumentUpdated en accion_descarga/{accionId}: para descargas tipo Cofersa envÃ­a correo HTML al iniciar (startedAt) y al finalizar (completedAt), con datos de la apertura (placa, marchamo, DUA, contenedor).",
    "lee": [
     "accion_descarga",
     "aperturas",
     "aperturasRecepcion"
    ],
    "escribe": [],
    "externos": [
     "SMTP Gmail (nodemailer) a destinatarios externos (Cofersa/Mayoreo/Febeca)"
    ]
   },
   {
    "nombre": "dashboardSaludOnAccionDescargaCreated",
    "repo": "Móvil",
    "tipo": "onCreate",
    "que_hace": "Trigger onDocumentCreated en accion_descarga/{accionId}: completa dayKeyCreado en la descarga y recalcula el agregado diario del dashboard de Salud Ocupacional.",
    "lee": [
     "accion_descarga",
     "aperturas",
     "dashboard_salud_daily"
    ],
    "escribe": [
     "accion_descarga",
     "dashboard_salud_daily"
    ],
    "externos": []
   },
   {
    "nombre": "dashboardSaludOnAccionDescargaUpdated",
    "repo": "Móvil",
    "tipo": "onUpdate",
    "que_hace": "Trigger onDocumentUpdated en accion_descarga/{accionId}: completa dayKeys (started/completed/finalizaciÃ³n mÃ©trica) y recalcula los dÃ­as afectados del dashboard diario.",
    "lee": [
     "accion_descarga",
     "aperturas",
     "dashboard_salud_daily"
    ],
    "escribe": [
     "accion_descarga",
     "dashboard_salud_daily"
    ],
    "externos": []
   },
   {
    "nombre": "dashboardSaludOnAperturaCreated",
    "repo": "Móvil",
    "tipo": "onCreate",
    "que_hace": "Trigger onDocumentCreated en aperturas/{apId}: completa dayKeyCreada y recalcula el agregado diario del dashboard.",
    "lee": [
     "aperturas",
     "accion_descarga",
     "dashboard_salud_daily"
    ],
    "escribe": [
     "aperturas",
     "dashboard_salud_daily"
    ],
    "externos": []
   },
   {
    "nombre": "dashboardSaludOnAperturaUpdated",
    "repo": "Móvil",
    "tipo": "onUpdate",
    "que_hace": "Trigger onDocumentUpdated en aperturas/{apId}: completa dayKeyCerrada y recalcula los dÃ­as afectados del dashboard diario.",
    "lee": [
     "aperturas",
     "accion_descarga",
     "dashboard_salud_daily"
    ],
    "escribe": [
     "aperturas",
     "dashboard_salud_daily"
    ],
    "externos": []
   },
   {
    "nombre": "rebuildDashboardSaludRange",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Recalcula (admin/dev o permiso saludOcupacional) el dashboard diario de Salud Ocupacional para un tenant/company en un rango de dÃ­as.",
    "lee": [
     "profiles",
     "accion_descarga",
     "aperturas",
     "dashboard_salud_daily"
    ],
    "escribe": [
     "dashboard_salud_daily"
    ],
    "externos": []
   },
   {
    "nombre": "refreshDashboardSaludTodayAndYesterday",
    "repo": "Móvil",
    "tipo": "scheduled",
    "que_hace": "Cada 30 minutos recalcula el dashboard diario de hoy y ayer para cada combinaciÃ³n tenant/company con actividad.",
    "lee": [
     "accion_descarga",
     "aperturas",
     "dashboard_salud_daily"
    ],
    "escribe": [
     "dashboard_salud_daily"
    ],
    "externos": []
   },
   {
    "nombre": "resetChecklistDiaria",
    "repo": "Móvil",
    "tipo": "scheduled",
    "que_hace": "A las 23:59 reinicia en todos los equipos las marcas de revisiÃ³n diaria (checklistD, fallas, marca de turno maÃ±ana).",
    "lee": [
     "equipos"
    ],
    "escribe": [
     "equipos"
    ],
    "externos": []
   },
   {
    "nombre": "finalizarRegistroChecklistDiariaMananaAuto",
    "repo": "Móvil",
    "tipo": "scheduled",
    "que_hace": "Cierre del turno maÃ±ana: genera Excel de equipos activos sin revisiÃ³n, lo envÃ­a por correo, marca checklistD_manana y reinicia checklistD.",
    "lee": [
     "equipos"
    ],
    "escribe": [
     "equipos"
    ],
    "externos": [
     "SMTP Gmail (nodemailer) con adjunto Excel (exceljs)"
    ]
   },
   {
    "nombre": "finalizarRegistroChecklistDiariaTardeAuto",
    "repo": "Móvil",
    "tipo": "scheduled",
    "que_hace": "Cierre del turno tarde: genera Excel de pendientes (con columna de revisiÃ³n en la maÃ±ana), lo envÃ­a por correo y limpia las marcas del dÃ­a.",
    "lee": [
     "equipos"
    ],
    "escribe": [
     "equipos"
    ],
    "externos": [
     "SMTP Gmail (nodemailer) con adjunto Excel (exceljs)"
    ]
   },
   {
    "nombre": "finalizarRegistroChecklistDiaria",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Legacy deshabilitado: siempre responde error indicando que el cierre manual fue reemplazado por los cierres automÃ¡ticos de 14:30 y 20:00.",
    "lee": [],
    "escribe": [],
    "externos": []
   },
   {
    "nombre": "sendTerceroQrBadge",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Genera el gafete PDF con QR de un usuario tercero (pdfkit) y lo envÃ­a por correo; requiere admin/dev o permiso saludOcupacional. Loguea el header Authorization crudo.",
    "lee": [
     "profiles",
     "usuariosTerceros"
    ],
    "escribe": [],
    "externos": [
     "SMTP Gmail (nodemailer)",
     "HTTP imÃ¡genes i.ibb.co (logo/firma)"
    ]
   },
   {
    "nombre": "sendTercerosQrBadgesSheet",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "Genera una hoja PDF con varios gafetes QR de terceros y la envÃ­a por correo; requiere admin/dev o permiso saludOcupacional.",
    "lee": [
     "profiles",
     "usuariosTerceros"
    ],
    "escribe": [],
    "externos": [
     "SMTP Gmail (nodemailer)",
     "HTTP imÃ¡genes i.ibb.co (logo)"
    ]
   },
   {
    "nombre": "uploadVisadoSignature",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": null,
    "lee": [
     "profiles",
     "visadosPorFirmar"
    ],
    "escribe": [
     "visadosPorFirmar"
    ],
    "externos": [
     "Cloud Storage (escritura visados/{uid}/firmas/*)"
    ]
   },
   {
    "nombre": "reenviarFacturaCofersaLote",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "ReenvÃ­a por correo un lote de facturas Cofersa con sus fotos adjuntas desde Storage y registra lastResentAt/lastResentBy en el lote.",
    "lee": [
     "profiles",
     "recepcionCofersa_lotes"
    ],
    "escribe": [
     "recepcionCofersa_lotes"
    ],
    "externos": [
     "Cloud Storage (descarga fotos)",
     "SMTP Gmail (nodemailer)"
    ]
   },
   {
    "nombre": "autoCerrarEntradasTerceros",
    "repo": "Móvil",
    "tipo": "scheduled",
    "que_hace": "A las 23:59 cierra automÃ¡ticamente las entradas abiertas de terceros: marca entrada=false y registra un evento SALIDA (AUTO_CIERRE) en controlTerceros si no tenÃ­an salida ese dÃ­a.",
    "lee": [
     "controlTerceros",
     "usuariosTerceros"
    ],
    "escribe": [
     "usuariosTerceros",
     "controlTerceros"
    ],
    "externos": []
   },
   {
    "nombre": "runAutoCerrarEntradasTercerosNow",
    "repo": "Móvil",
    "tipo": "callable",
    "que_hace": "EjecuciÃ³n manual (admin/dev o saludOcupacional) del auto-cierre de entradas de terceros.",
    "lee": [
     "profiles",
     "controlTerceros",
     "usuariosTerceros"
    ],
    "escribe": [
     "usuariosTerceros",
     "controlTerceros"
    ],
    "externos": []
   },
   {
    "nombre": "crearAperturaDesdeSRO",
    "repo": "Móvil",
    "tipo": "https",
    "que_hace": "Webhook HTTP que recibe una reserva de SRO y crea/actualiza la apertura aperturas/SRO_{reservaId} (tipo Recepcion EPA) con tenant/company/bodega fijos CR/OLO/CR-OLO-CLIRO.",
    "lee": [],
    "escribe": [
     "aperturas"
    ],
    "externos": [
     "SRO (invocador entrante vÃ­a webhook)"
    ]
   }
  ],
  "sql": [
   {
    "nombre": "app_perfiles_es_admin",
    "args": "",
    "retorna": "boolean",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "app_perfiles_proteger_campos",
    "args": "",
    "retorna": "trigger",
    "que_hace": null,
    "tablas": [
     "app_perfiles"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "auth_whoami",
    "args": "",
    "retorna": "jsonb",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_actor_email",
    "args": "",
    "retorna": "text",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_allocate_column",
    "args": "p_despacho_id uuid, p_lot_id text, p_len integer",
    "retorna": "integer[]",
    "que_hace": "Asigna un grupo de 3 (T) o 4 (C) posiciones consecutivas en la misma columna del layout de 24 posiciones, eligiendo el lado menos ocupado. Bloquea la fila del layout.",
    "tablas": [
     "despacho_dev_layout"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_allocate_double",
    "args": "p_despacho_id uuid, p_lot_id text",
    "retorna": "integer[]",
    "que_hace": "Asigna una tarima doble (D) a la primera fila con ambas posiciones libres del layout.",
    "tablas": [
     "despacho_dev_layout"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_allocate_single",
    "args": "p_despacho_id uuid, p_lot_id text",
    "retorna": "integer",
    "que_hace": "Asigna una tarima simple (S) alternando lados con cursores idx_l/idx_r y regla de pares; actualiza cursores.",
    "tablas": [
     "despacho_dev_layout"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_asignar_chofer",
    "args": "p_despacho_id uuid, p_chofer_id uuid",
    "retorna": "jsonb",
    "que_hace": "Asigna chofer a un despacho (valida scope); si estaba en chofer_pendiente lo pasa a completo y genera la boleta.",
    "tablas": [
     "despacho_dev_despachos",
     "despacho_dev_boletas"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_bodega_id",
    "args": "",
    "retorna": "text",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_boletas_exigir_scope",
    "args": "p_tenant_id text, p_company text, p_bodega_id text",
    "retorna": "void",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_choferes_actividad",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: registra en el log altas, bajas, ediciones y cambio de documento de choferes.",
    "tablas": [
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "dd_company",
    "args": "",
    "retorna": "text",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_custom_access_token_hook",
    "args": "event jsonb",
    "retorna": "jsonb",
    "que_hace": null,
    "tablas": [
     "app_perfiles",
     "despacho_dev_usuarios_scope"
    ],
    "llamada_desde": [
     "Supabase Auth (hook_custom_access_token)"
    ]
   },
   {
    "nombre": "dd_despachos_actividad",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: registra en el log creación, purga, cambios de estado (mapeados a tipos de evento), cambios de chofer y ediciones de datos de negocio del despacho.",
    "tablas": [
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "dd_eliminar_despacho_logico",
    "args": "p_despacho_id uuid, p_motivo text",
    "retorna": "void",
    "que_hace": "Borrado lógico: pasa el despacho a eliminado con motivo, deleted_at/by (valida scope).",
    "tablas": [
     "despacho_dev_despachos"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_ensure_layout",
    "args": "p_despacho_id uuid",
    "retorna": "despacho_dev_layout",
    "que_hace": "Crea (si falta) el layout de 24 posiciones vacías de un despacho y lo devuelve bloqueado.",
    "tablas": [
     "despacho_dev_despachos",
     "despacho_dev_layout"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_estado_familia_final",
    "args": "p_estado text",
    "retorna": "boolean",
    "que_hace": "True si el estado es de la familia final (finalizado, chofer_pendiente, completo, pendiente_validacion, despachado, rechazado).",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_exigir_scope",
    "args": "p_tenant text, p_company text, p_bodega text",
    "retorna": "void",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_finalizar_despacho",
    "args": "p_despacho_id uuid",
    "retorna": "jsonb",
    "que_hace": "Finaliza un despacho (desde creado/en proceso/finalizado): sin chofer queda chofer_pendiente; con chofer queda completo y genera boleta. Marca mrp_traslado=pendiente.",
    "tablas": [
     "despacho_dev_despachos",
     "despacho_dev_boletas"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_fotos_marcar_en_proceso",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: al insertar la primera foto, pasa el despacho de creado a en proceso.",
    "tablas": [
     "despacho_dev_despachos"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "dd_fotos_sync_contadores",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: tras insert/update/delete de fotos recalcula contadores del despacho.",
    "tablas": [
     "despacho_dev_despachos"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "dd_free_lot",
    "args": "p_despacho_id uuid, p_lot_id text",
    "retorna": "integer[]",
    "que_hace": "Libera todas las posiciones de un lote en el layout y recalcula cursores.",
    "tablas": [
     "despacho_dev_layout"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_generar_boleta",
    "args": "p_despacho_id uuid",
    "retorna": "uuid",
    "que_hace": "Genera (idempotente) la boleta BS-###### de un despacho con snapshot de despacho+chofer, pasa el despacho a pendiente_validacion y registra actividad. Exige chofer.",
    "tablas": [
     "despacho_dev_despachos",
     "despacho_dev_choferes",
     "despacho_dev_boletas",
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "dd_finalizar_despacho",
     "dd_asignar_chofer"
    ]
   },
   {
    "nombre": "dd_generar_boleta_manual",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_created_by text, p_payload jsonb",
    "retorna": "jsonb",
    "que_hace": "Variante con scope pasado por parámetro (tenant/company/bodega/created_by): mismas validaciones de vehículo y crea boleta manual. Sin llamadas en este repo (probable resto de una versión anterior).",
    "tablas": [
     "despacho_dev_boletas",
     "despacho_dev_actividad"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_generar_boleta_manual",
    "args": "p_payload jsonb",
    "retorna": "uuid",
    "que_hace": "crea boleta pendiente_validacion y registra actividad.",
    "tablas": [
     "despacho_dev_choferes",
     "despacho_dev_boletas",
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "src/services/despachoDev/boletasDev.js"
    ]
   },
   {
    "nombre": "dd_handle_new_user",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger en auth.users: si el signUp trae tenantId/company/bodegaId en metadata, crea la fila de despacho_dev_usuarios_scope.",
    "tablas": [
     "despacho_dev_usuarios_scope"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_jwt_claim",
    "args": "p_claim text",
    "retorna": "text",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_move_slot",
    "args": "p_despacho_id uuid, p_from integer, p_to integer",
    "retorna": "void",
    "que_hace": "Mueve una tarima de una posición a otra vacía del layout (1..24) y recalcula cursores.",
    "tablas": [
     "despacho_dev_layout"
    ],
    "llamada_desde": [
     "App móvil OLOso (otro repo) — no se usa desde AppOLO Desk"
    ]
   },
   {
    "nombre": "dd_purgar_despachos_eliminados",
    "args": "",
    "retorna": "integer",
    "que_hace": "Borra físicamente despachos eliminados hace más de 7 días; devuelve cuántos.",
    "tablas": [
     "despacho_dev_despachos"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_rechazar_boleta",
    "args": "p_boleta_id uuid, p_motivo text",
    "retorna": "jsonb",
    "que_hace": "pasa despacho a rechazado y registra actividad.",
    "tablas": [
     "despacho_dev_boletas",
     "despacho_dev_despachos",
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "src/services/despachoDev/boletasDev.js"
    ]
   },
   {
    "nombre": "dd_rechazar_boleta",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_boleta_id uuid, p_motivo text, p_rejected_by text",
    "retorna": "jsonb",
    "que_hace": "Variante con scope por parámetro: rechaza boleta pendiente del scope indicado y registra actividad.",
    "tablas": [
     "despacho_dev_boletas",
     "despacho_dev_actividad"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_registrar_actividad",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_entidad text, p_entidad_id uuid, p_tipo text, p_descripcion text, p_detalle jsonb",
    "retorna": "void",
    "que_hace": "Inserta un evento en despacho_dev_actividad con actor (auth.uid, email); ignora errores.",
    "tablas": [
     "despacho_dev_actividad"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_set_updated_at",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger genérico: updated_at = now().",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "dd_sync_contadores_despacho",
    "args": "p_despacho_id uuid",
    "retorna": "void",
    "que_hace": "Recalcula tarimas_s, tarimas_d (por lotes distintos, excluye tarima_proveedor) y fotos_count del despacho a partir de sus fotos.",
    "tablas": [
     "despacho_dev_fotos",
     "despacho_dev_despachos"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_tenant_id",
    "args": "",
    "retorna": "text",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_transicion_valida",
    "args": "p_desde text, p_hacia text",
    "retorna": "boolean",
    "que_hace": "Máquina de estados del despacho: true si la transición desde→hacia está permitida.",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "dd_validar_boleta",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_boleta_id uuid, p_checklist jsonb, p_firma_path text, p_validated_by text",
    "retorna": "jsonb",
    "que_hace": "Variante con scope por parámetro: exige checklist todo \"si\" y firma, pasa a despachado (y el despacho si existe).",
    "tablas": [
     "despacho_dev_boletas",
     "despacho_dev_despachos",
     "despacho_dev_actividad"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "dd_validar_boleta",
    "args": "p_boleta_id uuid, p_checklist jsonb, p_firma_path text",
    "retorna": "jsonb",
    "que_hace": "Valida boleta pendiente con checklist todo \"si\" y firma;",
    "tablas": [
     "despacho_dev_boletas",
     "despacho_dev_despachos",
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "src/services/despachoDev/boletasDev.js"
    ]
   },
   {
    "nombre": "dd_validar_chofer_con_cedula",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: no permite asignar un chofer sin foto de cédula registrada.",
    "tablas": [
     "despacho_dev_choferes"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "generate_tracking_number",
    "args": "",
    "retorna": "text",
    "que_hace": "Genera número TMS-YYYYMMDD-###### con tracking_number_seq (legado de plantilla TMS, sin uso).",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "handle_new_user_profile",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger en auth.users: crea la fila en profiles (legado TMS).",
    "tablas": [
     "profiles"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "md_aplicar_checklist_a_equipo",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: valida que el equipo sea del mismo scope y copia al equipo el resultado de la revisión diaria (turno mañana, fallas, falla_activa). Ignora filas migradas (legacy_id).",
    "tablas": [
     "mantenimiento_dev_equipos"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "md_checklists_actividad",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: registra revision_registrada y, si hay fallas, revision_con_fallas en el log (modulo=mantenimiento).",
    "tablas": [
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "md_dia_cr",
    "args": "",
    "retorna": "date",
    "que_hace": "Fecha actual en America/Costa_Rica.",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "md_equipos_actividad",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: registra altas, bajas, cambios de estado y de falla activa de equipos en el log (modulo=mantenimiento).",
    "tablas": [
     "despacho_dev_actividad"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "md_registrar_actividad",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_entidad text, p_entidad_id uuid, p_tipo text, p_descripcion text, p_detalle jsonb",
    "retorna": "void",
    "que_hace": "Igual que dd_registrar_actividad pero con modulo=mantenimiento.",
    "tablas": [
     "despacho_dev_actividad"
    ],
    "llamada_desde": []
   },
   {
    "nombre": "md_turno_cr",
    "args": "",
    "retorna": "text",
    "que_hace": "Turno actual en Costa Rica: manana antes de 14:30, si no tarde.",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "mrp_apply_articulo_stock_delta",
    "args": "p_tenant_id text, p_company text, p_warehouse_id uuid, p_location text, p_articulo_id uuid, p_delta integer, p_store_id uuid",
    "retorna": "void",
    "que_hace": "Núcleo de inventario: suma/resta cantidad en pallet_inventory_articulo (por almacén, ubicación, artículo y tienda), crea la fila si no existe, impide stock negativo y ajusta pallet_articulos.stock.",
    "tablas": [
     "pallet_inventory_articulo",
     "pallet_articulos"
    ],
    "llamada_desde": [
     "funciones mrp_articulo_*"
    ]
   },
   {
    "nombre": "mrp_articulo_ajuste_negativo",
    "args": "p_tenant_id text, p_company text, p_warehouse_id uuid, p_articulo_id uuid, p_quantity integer, p_reason text, p_origin_location text, p_user_id text, p_user_email text",
    "retorna": "jsonb",
    "que_hace": "Descarte: resta stock (origen por defecto pend, nunca tienda), registra movimiento ajuste_negativo y fila en descartes.",
    "tablas": [
     "pallet_inventory_articulo",
     "pallet_movimientos_articulo",
     "pallet_descartes_articulo"
    ],
    "llamada_desde": [
     "src/services/mrp/movimientos.js"
    ]
   },
   {
    "nombre": "mrp_articulo_ajuste_positivo",
    "args": "p_tenant_id text, p_company text, p_warehouse_id uuid, p_articulo_id uuid, p_quantity integer, p_reason text, p_user_id text, p_user_email text",
    "retorna": "jsonb",
    "que_hace": "Ingreso: suma stock en ubicación pend y registra movimiento ajuste_positivo.",
    "tablas": [
     "pallet_inventory_articulo",
     "pallet_movimientos_articulo"
    ],
    "llamada_desde": [
     "src/services/mrp/movimientos.js"
    ]
   },
   {
    "nombre": "mrp_articulo_transfer",
    "args": "p_tenant_id text, p_company text, p_warehouse_id uuid, p_origin_location text, p_destination_location text, p_articulo_id uuid, p_quantity integer, p_reason text, p_user_id text, p_user_email text, p_tienda_id uuid",
    "retorna": "jsonb",
    "que_hace": "Traslado dentro de un almacén entre ubicaciones (incluye tienda con p_tienda_id); registra movimiento traslado con task_id.",
    "tablas": [
     "pallet_inventory_articulo",
     "pallet_tiendas",
     "pallet_movimientos_articulo"
    ],
    "llamada_desde": [
     "src/services/mrp/movimientos.js",
     "mrp_consume_tarimas_external"
    ]
   },
   {
    "nombre": "mrp_articulo_warehouse_transfer",
    "args": "p_tenant_id text, p_company text, p_origin_warehouse_id uuid, p_dest_warehouse_id uuid, p_articulo_id uuid, p_origin_location text, p_dest_location text, p_quantity integer, p_reason text, p_user_id text, p_user_email text",
    "retorna": "jsonb",
    "que_hace": "Traslado entre dos almacenes del mismo tenant/company (catálogo compartido, mismo artículo); valida ubicaciones permitidas y registra movimiento de salida y de entrada con el mismo task_id.",
    "tablas": [
     "pallet_warehouses",
     "pallet_articulos",
     "pallet_inventory_articulo",
     "pallet_movimientos_articulo"
    ],
    "llamada_desde": [
     "src/services/mrp/movimientos.js"
    ]
   },
   {
    "nombre": "mrp_consume_bom",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_bodega_nombre text, p_bom_id uuid, p_multiplier integer, p_reason text, p_fecha date, p_user_id text, p_user_email text",
    "retorna": "jsonb",
    "que_hace": "Expande un BOM multiplicando cantidades y delega en mrp_consume_insumos.",
    "tablas": [
     "mrp_boms",
     "mrp_bom_insumos"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_consume_despacho",
    "args": "p_despacho_id uuid, p_origen text",
    "retorna": "jsonb",
    "que_hace": "Descuenta del MRP las tarimas S/D de un despacho finalizado según despacho_dev_mrp_tarimas_config, llamando mrp_consume_tarimas_external con external_event_id determinístico; guarda resultado/errores e intentos en mrp_traslado*.",
    "tablas": [
     "despacho_dev_despachos",
     "despacho_dev_mrp_tarimas_config",
     "auth.users"
    ],
    "llamada_desde": [
     "mrp_consume_despachos_pendientes"
    ]
   },
   {
    "nombre": "mrp_consume_despachos_pendientes",
    "args": "p_limit integer, p_min_edad interval, p_origen text",
    "retorna": "jsonb",
    "que_hace": "Respaldo del servidor (cron cada 5 min): procesa hasta N despachos finalizados (<60 días) con mrp_traslado distinto de ok, con límite de 12 intentos o 1 h de espera.",
    "tablas": [
     "despacho_dev_despachos",
     "despacho_dev_mrp_tarimas_config"
    ],
    "llamada_desde": [
     "cron.job mrp-despachos-respaldo (*/5 * * * *)"
    ]
   },
   {
    "nombre": "mrp_consume_insumos",
    "args": "p_tenant_id text, p_company text, p_bodega_id text, p_bodega_nombre text, p_items jsonb, p_reason text, p_fecha date, p_user_id text, p_user_email text, p_bom_id uuid, p_bom_codigo text, p_multiplier numeric",
    "retorna": "jsonb",
    "que_hace": "Consume insumos (lista jsonb): valida stock, lo descuenta en mrp_insumos y registra un evento consume por insumo en mrp_eventos.",
    "tablas": [
     "mrp_insumos",
     "mrp_eventos"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js",
     "mrp_consume_bom"
    ]
   },
   {
    "nombre": "mrp_consume_tarimas_external",
    "args": "p_tenant_id text, p_company text, p_external_event_id text, p_bodega_id text, p_articulo_codigo text, p_quantity integer, p_reason text, p_user_id text, p_user_email text, p_tienda_externa text, p_created_at timestamp with time zone",
    "retorna": "jsonb",
    "que_hace": "Consumo idempotente de tarimas desde app externa/despacho: resuelve almacén por bodega_id, artículo por código y tienda por external_code; registra en pallet_external_consumptions y hace traslado almacen→tienda. Si el evento ya existe con el mismo payload devuelve el resultado previo.",
    "tablas": [
     "pallet_warehouses",
     "pallet_articulos",
     "pallet_tiendas",
     "pallet_external_consumptions",
     "pallet_inventory_articulo",
     "pallet_movimientos_articulo"
    ],
    "llamada_desde": [
     "scripts/import-mrp-movimientos-tarimas.mjs",
     "functions/index.js consumeTarimasFromExternalApp (Firebase callable)",
     "mrp_consume_despacho"
    ]
   },
   {
    "nombre": "mrp_create_articulo",
    "args": "p_tenant_id text, p_company text, p_warehouse_id uuid, p_nombre text, p_cliente_id uuid, p_codigo text",
    "retorna": "jsonb",
    "que_hace": "Crea artículo con código correlativo A0000 (lock advisory) o código manual validado.",
    "tablas": [
     "pallet_articulos"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_create_bom",
    "args": "p_tenant_id text, p_company text, p_nombre text, p_items jsonb",
    "retorna": "jsonb",
    "que_hace": "Crea BOM con código BOM000 y sus renglones validando insumos no duplicados y cantidades enteras.",
    "tablas": [
     "mrp_boms",
     "mrp_bom_insumos",
     "mrp_insumos"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_create_cliente",
    "args": "p_tenant_id text, p_company text, p_nombre text",
    "retorna": "jsonb",
    "que_hace": "Crea cliente con código correlativo CL0000.",
    "tablas": [
     "pallet_clientes"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_create_insumo",
    "args": "p_tenant_id text, p_company text, p_nombre text, p_detalle text, p_price numeric, p_price_mode text, p_codigo text",
    "retorna": "jsonb",
    "que_hace": "Crea insumo con código AI000 o manual, precio >=0 y modo unit/batch.",
    "tablas": [
     "mrp_insumos"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_create_tienda",
    "args": "p_tenant_id text, p_company text, p_nombre text, p_cliente_id uuid",
    "retorna": "jsonb",
    "que_hace": "Crea tienda con código correlativo TD0000.",
    "tablas": [
     "pallet_tiendas"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_delete_tienda",
    "args": "p_tenant_id text, p_company text, p_tienda_id uuid",
    "retorna": "void",
    "que_hace": "Borra una tienda si no tiene stock asignado: limpia sus filas de inventario en cero y desliga consumos externos.",
    "tablas": [
     "pallet_tiendas",
     "pallet_inventory_articulo",
     "pallet_external_consumptions"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "mrp_next_movement_code",
    "args": "",
    "retorna": "text",
    "que_hace": "Código MOV-YYYYMMDD-###### con mrp_movement_code_seq.",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "mrp_set_updated_at",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger genérico: updated_at = now().",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "mrp_update_bom",
    "args": "p_tenant_id text, p_company text, p_bom_id uuid, p_nombre text, p_items jsonb",
    "retorna": "jsonb",
    "que_hace": "Renombra un BOM y reemplaza todos sus renglones con validaciones.",
    "tablas": [
     "mrp_boms",
     "mrp_bom_insumos",
     "mrp_insumos"
    ],
    "llamada_desde": [
     "src/services/mrp/catalogos.js"
    ]
   },
   {
    "nombre": "ops3d_notify_despacho",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: emite un mensaje Realtime broadcast (canal privado ops3d:<bodega>) cuando cambia un despacho o su layout.",
    "tablas": [
     "realtime.messages"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "ops3d_notify_personal",
    "args": "p_bodega text, p_fecha date",
    "retorna": "void",
    "que_hace": "Emite broadcast Realtime ops3d:<bodega> de que cambió el personal del día (lo llama bit2-api).",
    "tablas": [
     "realtime.messages"
    ],
    "llamada_desde": [
     "bit2-api/src/ops3dPersonalSync.js"
    ]
   },
   {
    "nombre": "org_set_updated_at",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger genérico: updated_at = now().",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rd_acc_descarga_notificar",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: notifica (webhook) la nueva acción de descarga.",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rd_acc_recepcion_notificar",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: notifica (webhook) la nueva acción de recepción.",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rd_aperturas_calcular_tiempo",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: al cerrar una apertura calcula tiempo en proceso (ms, min, texto).",
    "tablas": [
     "recepcion_dev_aperturas"
    ],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rd_aperturas_notificar",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: notifica (webhook) la nueva apertura.",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rd_checklist_falla_notificar",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger: notifica (webhook) una revisión diaria con fallas.",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rd_format_duracion",
    "args": "ms bigint",
    "retorna": "text",
    "que_hace": "Formatea milisegundos como \"1h 05m\" / \"3m 07s\" / \"12s\".",
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "rd_notificar_evento",
    "args": "tipo text, fila jsonb",
    "retorna": "void",
    "que_hace": "se usa para push notifications.",
    "tablas": [
     "vault.decrypted_secrets"
    ],
    "llamada_desde": [
     "triggers rd_*_notificar"
    ]
   },
   {
    "nombre": "rd_set_updated_at",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger genérico: updated_at = now().",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "rls_auto_enable",
    "args": "",
    "retorna": "event_trigger",
    "que_hace": null,
    "tablas": [],
    "llamada_desde": []
   },
   {
    "nombre": "set_updated_at",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger genérico: updated_at = now() (usado por profiles).",
    "tablas": [],
    "llamada_desde": [
     "trigger"
    ]
   },
   {
    "nombre": "update_updated_at_column",
    "args": "",
    "retorna": "trigger",
    "que_hace": "Trigger genérico updated_at sin uso (ningún trigger lo referencia).",
    "tablas": [],
    "llamada_desde": []
   }
  ],
  "triggers": [
   {
    "tabla": "app_perfiles",
    "nombre": "app_perfiles_proteger_campos",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": null
   },
   {
    "tabla": "app_perfiles",
    "nombre": "app_perfiles_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "despacho_dev_boletas",
    "nombre": "dd_boletas_set_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "despacho_dev_choferes",
    "nombre": "dd_choferes_actividad",
    "evento": "AFTER INSERT OR DELETE OR UPDATE FOR EACH ROW",
    "que_hace": "registra en el log altas, bajas, ediciones y cambio de documento de choferes."
   },
   {
    "tabla": "despacho_dev_choferes",
    "nombre": "dd_choferes_set_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "despacho_dev_despachos",
    "nombre": "dd_despachos_actividad",
    "evento": "AFTER INSERT OR DELETE OR UPDATE FOR EACH ROW",
    "que_hace": "registra en el log creación, purga, cambios de estado (mapeados a tipos de evento), cambios de chofer y ediciones de datos de negocio del despacho."
   },
   {
    "tabla": "despacho_dev_despachos",
    "nombre": "dd_despachos_set_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "despacho_dev_despachos",
    "nombre": "dd_despachos_validar_chofer",
    "evento": "BEFORE INSERT OR UPDATE FOR EACH ROW",
    "que_hace": "no permite asignar un chofer sin foto de cédula registrada."
   },
   {
    "tabla": "despacho_dev_despachos",
    "nombre": "trg_ops3d_despacho",
    "evento": "AFTER INSERT OR UPDATE FOR EACH ROW",
    "que_hace": "emite un mensaje Realtime broadcast (canal privado ops3d:<bodega>) cuando cambia un despacho o su layout."
   },
   {
    "tabla": "despacho_dev_fotos",
    "nombre": "dd_fotos_marcar_en_proceso",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "al insertar la primera foto, pasa el despacho de creado a en proceso."
   },
   {
    "tabla": "despacho_dev_fotos",
    "nombre": "dd_fotos_sync_contadores",
    "evento": "AFTER INSERT OR DELETE OR UPDATE FOR EACH ROW",
    "que_hace": "tras insert/update/delete de fotos recalcula contadores del despacho."
   },
   {
    "tabla": "despacho_dev_layout",
    "nombre": "dd_layout_set_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "despacho_dev_layout",
    "nombre": "trg_ops3d_layout",
    "evento": "AFTER INSERT OR UPDATE FOR EACH ROW",
    "que_hace": "emite un mensaje Realtime broadcast (canal privado ops3d:<bodega>) cuando cambia un despacho o su layout."
   },
   {
    "tabla": "despacho_dev_mrp_tarimas_config",
    "nombre": "dd_mrp_tarimas_config_set_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "mantenimiento_dev_checklists_diarias",
    "nombre": "md_checklists_actividad",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "registra revision_registrada y, si hay fallas, revision_con_fallas en el log (modulo=mantenimiento)."
   },
   {
    "tabla": "mantenimiento_dev_checklists_diarias",
    "nombre": "md_checklists_aplicar_a_equipo",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "valida que el equipo sea del mismo scope y copia al equipo el resultado de la revisión diaria (turno mañana, fallas, falla_activa). Ignora filas migradas (legacy_id)."
   },
   {
    "tabla": "mantenimiento_dev_checklists_diarias",
    "nombre": "rd_checklist_falla_notificar",
    "evento": "AFTER INSERT FOR EACH ROW WHEN new.has_fallas) EXECUTE FUNCTION rd_checklist_falla_notificar(",
    "que_hace": "notifica (webhook) una revisión diaria con fallas."
   },
   {
    "tabla": "mantenimiento_dev_equipos",
    "nombre": "md_equipos_actividad",
    "evento": "AFTER INSERT OR DELETE OR UPDATE FOR EACH ROW",
    "que_hace": "registra altas, bajas, cambios de estado y de falla activa de equipos en el log (modulo=mantenimiento)."
   },
   {
    "tabla": "mantenimiento_dev_equipos",
    "nombre": "md_equipos_set_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "mrp_boms",
    "nombre": "trg_mrp_boms_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "mrp_insumos",
    "nombre": "trg_mrp_insumos_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "org_bodegas",
    "nombre": "org_bodegas_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "org_companies",
    "nombre": "org_companies_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "org_tenants",
    "nombre": "org_tenants_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_articulos",
    "nombre": "trg_pallet_articulos_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_clientes",
    "nombre": "trg_pallet_clientes_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_external_consumptions",
    "nombre": "trg_pallet_external_consumptions_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_inventory_articulo",
    "nombre": "trg_pallet_inv_art_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_motivos",
    "nombre": "trg_pallet_motivos_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_tiendas",
    "nombre": "trg_pallet_tiendas_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "pallet_warehouses",
    "nombre": "trg_pallet_warehouses_updated",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "profiles",
    "nombre": "set_profiles_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "recepcion_dev_acciones_descarga",
    "nombre": "rd_acc_descarga_notificar",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "notifica (webhook) la nueva acción de descarga."
   },
   {
    "tabla": "recepcion_dev_acciones_descarga",
    "nombre": "recepcion_dev_acc_descarga_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "recepcion_dev_acciones_recepcion",
    "nombre": "rd_acc_recepcion_notificar",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "notifica (webhook) la nueva acción de recepción."
   },
   {
    "tabla": "recepcion_dev_acciones_recepcion",
    "nombre": "recepcion_dev_acc_recepcion_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "recepcion_dev_aperturas",
    "nombre": "rd_aperturas_calcular_tiempo",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "al cerrar una apertura calcula tiempo en proceso (ms, min, texto)."
   },
   {
    "tabla": "recepcion_dev_aperturas",
    "nombre": "rd_aperturas_notificar",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "notifica (webhook) la nueva apertura."
   },
   {
    "tabla": "recepcion_dev_aperturas",
    "nombre": "recepcion_dev_aperturas_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "recepcion_dev_cofersa_lotes",
    "nombre": "recepcion_dev_cofersa_lotes_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "recepcion_dev_tareas_apertura",
    "nombre": "recepcion_dev_tareas_apertura_updated_at",
    "evento": "BEFORE UPDATE FOR EACH ROW",
    "que_hace": "Actualiza updated_at"
   },
   {
    "tabla": "auth.users",
    "nombre": "on_auth_user_created",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "Trigger en auth.users: si el signUp trae tenantId/company/bodegaId en metadata, crea la fila de despacho_dev_usuarios_scope."
   },
   {
    "tabla": "auth.users",
    "nombre": "on_auth_user_created_create_profile",
    "evento": "AFTER INSERT FOR EACH ROW",
    "que_hace": "Trigger en auth.users: crea la fila en profiles (legado TMS)."
   },
   {
    "tabla": "(event trigger)",
    "nombre": "ensure_rls",
    "evento": "ddl_command_end",
    "que_hace": null
   }
  ],
  "cron": [
   {
    "nombre": "mrp-despachos-respaldo",
    "schedule": "*/5 * * * *",
    "que_hace": "select public.mrp_consume_despachos_pendientes(50)"
   }
  ],
  "edge": [
   {
    "nombre": "ops-3d-snapshot",
    "que_hace": "Endpoint de solo lectura para el Proceso 3D de SRO (contrato v1). Valida el Bearer de SRO contra el proyecto SRO (sesión, org del almacén y permiso proceso3d.view vía RPC has_org_permission), mapea sro_warehouse_id→bodega y devuelve la foto del día de despachos (estado, layout, actividad, chofer).",
    "tablas": [
     "ops3d_bodega_sro",
     "ops3d_personal_dia",
     "ops3d_personal_sync",
     "despacho_dev_despachos",
     "despacho_dev_estados",
     "despacho_dev_layout",
     "despacho_dev_actividad",
     "despacho_dev_choferes",
     "despacho_dev_fotos",
     "despacho_dev_boletas",
     "app_perfiles",
     "storage: despacho-dev-fotos"
    ],
    "externos": []
   }
  ],
  "bit2": {
   "que_es": "Además corre cada 60 s un sync de personal en sitio hacia Supabase (Proceso 3D de SRO).",
   "endpoints": [
    {
     "metodo": "GET",
     "ruta": "/health",
     "que_hace": "Health check sin auth."
    },
    {
     "metodo": "GET",
     "ruta": "/overtime",
     "que_hace": "Registros de horas extra (rango from/to) desde BIT2, filtrados por coordinador según email/rol y cruzados con overtimeApprovals. Rol administrativo/dev."
    },
    {
     "metodo": "POST",
     "ruta": "/overtime/decide",
     "que_hace": "Aprueba/rechaza un registro (attendanceId, status, note, record) y escribe overtimeApprovals/{attendanceId}. Rol administrativo/dev."
    },
    {
     "metodo": "GET",
     "ruta": "/overtime/coordinators",
     "que_hace": "Lista coordinadores (nameGroup distintos de BIT2) con su correo de appConfig/overtimeCoordinatorEmails. Solo dev."
    },
    {
     "metodo": "POST",
     "ruta": "/overtime/coordinators",
     "que_hace": "Guarda el mapeo coordinador-email/rol/excluido en appConfig/overtimeCoordinatorEmails. Solo dev."
    },
    {
     "metodo": "GET",
     "ruta": "/overtime/users-sync",
     "que_hace": "Devuelve empleados distintos de BIT2 (puesto, grupo, horario) para que Desk los guarde en overtimeUsers. Rol administrativo/dev."
    },
    {
     "metodo": "GET",
     "ruta": "/attendance/marks",
     "que_hace": "Marcas de un día: día en curso desde dbo.GLogs (fichadas crudas), días pasados desde dbo.view_calculatedAttendance, con horario del empleado."
    }
   ],
   "sql_server": [
    {
     "objeto": "dbo.view_calculatedAttendance",
     "tipo": "vista",
     "uso": "Asistencia consolidada con horas extra (overtime, coordinadores, users-sync, marcas de días pasados, última fecha disponible)."
    },
    {
     "objeto": "dbo.view_schedules",
     "tipo": "vista",
     "uso": "Horarios (InOutStr, nombre, código) unidos a asistencia y marcas."
    },
    {
     "objeto": "dbo.GLogs",
     "tipo": "tabla",
     "uso": "Fichadas crudas del reloj (marcas del día; sync de personal en sitio; última marca)."
    },
    {
     "objeto": "dbo.employees",
     "tipo": "tabla",
     "uso": "Empleados (nombre, puesto, departamento, grupo)."
    },
    {
     "objeto": "dbo.employeesGroups",
     "tipo": "tabla",
     "uso": "Grupo/coordinador del empleado (nameGroup)."
    },
    {
     "objeto": "dbo.jobPositions",
     "tipo": "tabla",
     "uso": "Puesto del empleado (sync personal)."
    },
    {
     "objeto": "dbo.departaments",
     "tipo": "tabla",
     "uso": "Departamento del empleado (sync personal)."
    },
    {
     "objeto": "dbo.calendarEmployees",
     "tipo": "tabla",
     "uso": "Horario asignado por empleado/fecha."
    }
   ]
  },
  "storage": [
   {
    "donde": "Supabase",
    "ruta": "despacho-dev-fotos",
    "uso": "Fotos de carga de despachos, fotos de cédula de choferes y firmas de boletas. Rutas <tenant>/<company>/<bodega>/...; Escriben src/services/despachoDev/boletasDev.js y choferesDev.js (firmas y cédulas) y la app móvil (fotos de carga);"
   },
   {
    "donde": "Supabase",
    "ruta": "recepcion-dev-fotos",
    "uso": "Fotos de Recepción Dev (app móvil)."
   },
   {
    "donde": "Supabase",
    "ruta": "tracking-event-photos",
    "uso": "Sin uso en el repo."
   },
   {
    "donde": "Firebase Storage",
    "ruta": "despachos/{tenantId}/{company}/{bodegaId}/{despachoId}/{archivo}.jpg",
    "uso": "Fotos de tarimas de despacho (móvil DespachosContext.js, features/despacho/services/despachos.js); legado despachos/{despachoId}/{fotoId}.jpg"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "aperturas/{tenantId}/{company}/{bodegaId}/{aperturaId}/{archivo}",
    "uso": "Fotos de aperturas de seguridad (móvil features/salud-ocupacional/services/aperturas.js); legado aperturas/{aperturaId}/{archivo}"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "aperturasRecepcion/{tenantId}/{company}/{bodegaId}/{aperturaId}/[facturas/]{archivo}.jpg",
    "uso": "Fotos y facturas de aperturas de recepción (móvil)"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "recepcionCofersa/fotos/{tenantId}/{company}/{bodegaId}/{loteId}/{id}.jpg",
    "uso": "Fotos de facturas Cofersa; las descargan consolidarFacturasCofersa/reenviarFacturaCofersaLote"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "fotoTerceros/{tenantId}/{company}/{bodegaId}/{terceroId}.jpg",
    "uso": "Foto de perfil de terceros (móvil UsuariosTercerosScreen)"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "visados/{uid}/firmas/{role}.png",
    "uso": "Firmas de visados (escritas por la callable uploadVisadoSignature; leídas en Desk y móvil)"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "visados/{uid}/pdf/{archivo}.pdf",
    "uso": "PDF de visado generado en Desk (AdministrarVisados.jsx)"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "documentacion/{tenantId}/{company}/{categoria}/{timestamp}-{slug}.pdf",
    "uso": "PDFs de Documentación (Desk DocumentacionPage.jsx)"
   },
   {
    "donde": "Firebase Storage",
    "ruta": "(Supabase Storage) despacho-dev-fotos",
    "uso": "Bucket de Supabase para fotos del módulo despacho-dev (móvil); no es Firebase Storage"
   }
  ]
 },
 "cruces": [
  {
   "de": "accion_descarga.reservaId",
   "a": "SRO.reservations",
   "tipo": "N:1"
  },
  {
   "de": "accion_descarga.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "accion_descarga.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "accion_descarga.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "accion_descarga.idAnden",
   "a": "SRO.docks (probable)",
   "tipo": "N:1"
  },
  {
   "de": "accion_recepcion.reservaId",
   "a": "SRO.reservations",
   "tipo": "N:1"
  },
  {
   "de": "accion_recepcion.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "accion_recepcion.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "accion_recepcion.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "accion_recepcion.idAnden",
   "a": "SRO.docks (probable)",
   "tipo": "N:1"
  },
  {
   "de": "aperturas.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "aperturas.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "aperturas.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "aperturasRecepcion.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "aperturasRecepcion.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "aperturasRecepcion.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "aperturasRecepcion.reservaId",
   "a": "SRO.reservations",
   "tipo": "N:1"
  },
  {
   "de": "controlMarcas/{id}/marcas.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "controlMarcas/{id}/marcas.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "controlTerceros.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "controlTerceros.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "controlTerceros.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "dashboard_salud_daily.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "dashboard_salud_daily.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "dashboard_salud_daily.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "despachos.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "despachos.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "despachos.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "despachos/{id}/fotos.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "despachos/{id}/fotos.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "despachos/{id}/fotos.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "documentacion.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "documentacion.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "equipos.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "equipos.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "equipos.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "mail_logs.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "mail_logs.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "mrpTarimasConfig.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "mrpTarimasConfig.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "mrpTarimasConfig.articuloD",
   "a": "Supabase artículos MRP (probable)",
   "tipo": "N:1"
  },
  {
   "de": "mrpTarimasConfig.articuloS",
   "a": "Supabase artículos MRP (probable)",
   "tipo": "N:1"
  },
  {
   "de": "notifications.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "notifications.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "notifications.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "overtimeApprovals.attendanceId",
   "a": "BIT2 dbo.view_calculatedAttendance",
   "tipo": "N:1"
  },
  {
   "de": "overtimeUsers.idEmployee",
   "a": "BIT2 dbo.employees",
   "tipo": "N:1"
  },
  {
   "de": "overtimeUsers.scheduleId",
   "a": "BIT2 dbo.view_schedules",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control.idEmployee",
   "a": "BIT2 dbo.employees",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control.lastAttendanceId",
   "a": "BIT2 dbo.view_calculatedAttendance",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control/{id}/approved.idSchedule",
   "a": "BIT2 dbo.view_schedules",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control/{id}/approved.attendanceId",
   "a": "BIT2 dbo.view_calculatedAttendance",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control/{id}/approved.idEmployee",
   "a": "BIT2 dbo.employees",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control/{id}/rejected.idSchedule",
   "a": "BIT2 dbo.view_schedules",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control/{id}/rejected.attendanceId",
   "a": "BIT2 dbo.view_calculatedAttendance",
   "tipo": "N:1"
  },
  {
   "de": "overtime_control/{id}/rejected.idEmployee",
   "a": "BIT2 dbo.employees",
   "tipo": "N:1"
  },
  {
   "de": "overtime_manager_validated.idEmployee",
   "a": "BIT2 dbo.employees",
   "tipo": "N:1"
  },
  {
   "de": "pesajes.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "pesajes.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "pesajes.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "profiles.uid",
   "a": "Firebase Auth uid",
   "tipo": "N:1"
  },
  {
   "de": "profiles.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "profiles.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "profiles.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "profiles.bodegaIds",
   "a": "Supabase org_bodegas",
   "tipo": "N:M"
  },
  {
   "de": "recepcionCofersa_lotes.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "recepcionCofersa_lotes.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "recepcionCofersa_lotes.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "solicitudesOT.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "solicitudesOT.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "solicitudesOT.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "tareas_apertura.reservaId",
   "a": "SRO.reservations",
   "tipo": "N:1"
  },
  {
   "de": "tareas_apertura.providerId",
   "a": "SRO.providers",
   "tipo": "N:1"
  },
  {
   "de": "tareas_apertura.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "tareas_apertura.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "tareas_apertura.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "usuariosTerceros.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "usuariosTerceros.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "usuariosTerceros.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "visados.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "visados.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "visados.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "visadosPorFirmar.tenantId",
   "a": "Supabase org_tenants",
   "tipo": "N:1"
  },
  {
   "de": "visadosPorFirmar.company",
   "a": "Supabase org_companies",
   "tipo": "N:1"
  },
  {
   "de": "visadosPorFirmar.bodegaId",
   "a": "Supabase org_bodegas",
   "tipo": "N:1"
  },
  {
   "de": "profiles.permisos",
   "a": "permission_roles.permisos",
   "tipo": "N:1 (denormalizado)"
  },
  {
   "de": "despachos.mrpTraslado",
   "a": "Supabase MRP (traslado de tarimas)",
   "tipo": "N:1"
  }
 ]
};
