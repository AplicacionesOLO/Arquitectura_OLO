// ═══════════════════════════════════════════════════════════════════════════
// DATOS · CONTEXTO — lo que se sabe de OLO fuera del árbol de procesos:
// localizaciones, aplicaciones y versiones, clientes y sus reglas operativas,
// fuentes del levantamiento y puntos de extensión de eflow / WMH.
// Cada hecho cita de dónde sale (procedimiento, manual, levantamiento o base).
// Los conteos (pantallas, tablas, pasos, glosario) NO están aquí: la vista los
// calcula de los datos vivos para que no se desactualicen.
// ═══════════════════════════════════════════════════════════════════════════

export const LOCALIZACIONES = [
  { pais: "Costa Rica", estado: "confirmed", etiqueta: "Operación activa",
    detalle: "CEDI OLO (almacén 0001 en eflow WMS) con los clientes COFERSA (compañía 0109) y Ferretería EPA. Stack completo: el Softland propio de OLO (compañía OVERSEAS: factura los servicios logísticos —almacenaje, manejo ZF, flete— en colones y dólares, cobra, paga y lleva la contabilidad; factura electrónica a Hacienda por Documentos Electrónicos), el Softland de cada cliente que llega a eFlow por eIntegra, eflow WMS de escritorio y handheld, Torre de Control WMH y el SORTER CLIRO de Mecalux para el cross-docking de EPA.",
    sistemas: ["Softland v7.00 · OVERSEAS (OLO)", "Softland del cliente (Cofersa)", "Documentos Electrónicos 4.4", "eflow WMS 3.2.8.5", "handheld 3.1.73.1", "WMH 4.18.4.4", "SORTER CLIRO", "AppOLO Desk + móvil 9.3.5", "SRO", "BIT2", "eIntegra (EPA / COFERSA / MAYOREO)"] },
  { pais: "Venezuela", estado: "partial", etiqueta: "Próxima expansión",
    detalle: "Instancias propias de eflow por compañía (Beval, Febeca, Sillaca) y una Torre de Control WMH; Softland por compañía (Beval, Febeca, Sillaca, Trexa, Prisma) y middleware eIntegra. Pendiente: requerimientos SENIAT, IVA venezolano y formato de libros fiscales en Monitor Fiscal.",
    sistemas: ["eflow Beval · Febeca · Sillaca", "WMH VE", "Softland ×5 compañías", "eIntegra VE"] },
];

// vista: a dónde lleva el botón dentro del BPA
export const APLICACIONES = [
  { nombre: "Softland ERP", version: "v7.00 · motor Exactus", tipo: "ERP (contabilidad, facturación, compras, inventario contable)", uso: "Maestros, facturación electrónica (Hacienda), cuentas por cobrar y pagar. OLO usa su propia compañía OVERSEAS (Overseas Logistics Operations S A)", fuente: "17 manuales Softland + manual del Softland de OLO (OVERSEAS, 25/09/2026)", vista: { tab: "softland", view: "manual" } },
  { nombre: "eflow WMS · Desktop", version: "v3.2.8.5 · Windows", tipo: "WMS de escritorio (ePRAC)", uso: "Órdenes de recepción y expedición, acciones de trabajo, inventario, configuración, reportes", fuente: "Crawl de la app (23/09/2026)", vista: { tab: "ops", view: "wms" } },
  { nombre: "eflow WMS · RF (handheld)", version: "3.1.73.1 · Android (Xamarin)", tipo: "Terminal de piso", uso: "Recibo, almacenaje, picking, despacho, carga camión, inventario y control: 5 módulos, 18 opciones", fuente: "Mapa de la app en el teléfono (25/09/2026) + capturas de los manuales CEDI", vista: { tab: "ops", view: "hh" } },
  { nombre: "WMH · Torre de Control", version: "v4.18.4.4 · web (Angular)", tipo: "TMS de distribución (ePRAC)", uso: "Viajes, rutas, muelles, bajadas, choferes y unidades", fuente: "Levantamiento (22/09/2026) + manual (09/2026)", vista: { tab: "ops", view: "wmh" } },
  { nombre: "SORTER CLIRO (CliroSorter)", version: "web · http://10.17.225.85:2030/", tipo: "Sorter de cross-docking (Mecalux)", uso: "Clasificación por bajada / tienda de EPA (Nivel 1 y Planta Baja)", fuente: "Manual SORTER CLIRO (09/2026)", vista: { tab: "ops", view: "sorter" } },
  { nombre: "AppOLO Desk", version: "web · React + Firebase Hosting", tipo: "App propia de OLO · consola de supervisión", uso: "Reportes y métricas de recepción, descarga y despacho; usuarios y permisos; equipos y mantenimiento programado; MRP de tarimas completo; horas extra (BIT2); visados con PDF; pesaje de tarimas; tablero de despachos y Ops 3D", fuente: "Código del repositorio y bases en vivo (16/11/2026)", vista: { tab: "ops", view: "appolo" } },
  { nombre: "AppOLO móvil (antes «Apolo»)", version: "9.3.5 · Android/iOS (Expo)", tipo: "App propia de OLO · operación de piso", uso: "Aperturas y descargas con la reserva de SRO, (New)Despacho EPA con foto y QR de cada tarima, boleta y salida por casetilla, revisión diaria de equipos, OTs, terceros y visados, insumos y recetas del MRP", fuente: "Manual de uso 9.3.3 (13/11/2026) y código 9.3.5 (16/11/2026)", vista: { tab: "ops", view: "appolo", sub: "manual" } },
  { nombre: "SRO", version: "web · Supabase", tipo: "Reservas de andén (citas de descarga)", uso: "Agenda de camiones por bodega y andén; AppOLO lee las reservas de hoy y le devuelve los estados de la descarga", fuente: "Esquema de la base + código de AppOLO", vista: { tab: "integrations", cat: "sro" } },
  { nombre: "BIT2 · reloj marcador", version: "SQL Server · API interna bit2-api", tipo: "Asistencia del personal", uso: "Marcas y horarios; base de las horas extra de AppOLO y del personal en sitio de Ops 3D", fuente: "Código de bit2-api (16/11/2026)", vista: { tab: "integrations", view: "appolo" } },
  { nombre: "Softland · Documentos Electrónicos", version: "v4.4 · aplicación aparte", tipo: "Factura electrónica (Hacienda CR)", uso: "Genera, firma y envía a Hacienda el XML v4.4 de las facturas de OLO y recibe los comprobantes de proveedores", fuente: "Manual del Softland de OLO (OVERSEAS, 25/09/2026)", vista: { tab: "softland", view: "manual" } },
  { nombre: "eIntegra", version: "middleware", tipo: "Integración ERP ↔ WMS", uso: "Bases EINTEGRA_COFERSA / EINTEGRA_EPA / EINTEGRA_MAYOREO (PROD CR, lectura desde el 25/09/2026) y eIntegra VE; el mecanismo no está documentado", fuente: "Backbone SQL · esquema eIntegra VE", vista: { tab: "integrations" } },
  { nombre: "Excel / Drive", version: "—", tipo: "Controles manuales", uso: "Control diario de viajes, devoluciones, garantías, taller, cargas de contenedor", fuente: "Procedimientos CEDI-01, CEDI-04, CEDI-14", vista: { tab: "olo-arch", codigo: "CEDI-14" } },
];

export const CLIENTES = [
  { nombre: "COFERSA", codigo: "Compañía 0109 en eflow", color: "#1d4ed8",
    operacion: "Se procesa por banda transportadora y mesanín: todo pedido pasa por Torre de Control, que asigna viaje, prioridad y banda. Se factura en Softland y se despacha por banda (máster) u original (tarima).",
    procesos: ["CEDI-01", "CEDI-05", "CEDI-06", "CEDI-07", "CEDI-08", "CEDI-10", "CEDI-09", "CEDI-11", "CEDI-12", "CEDI-14"] },
  { nombre: "Ferretería EPA", codigo: "Tiendas EPA", color: "#b45309",
    operacion: "No usa banda ni mesanín, por eso no pasa por Torre de Control. Programación semanal por tienda, cross-docking en el SORTER CLIRO y despacho a tienda con Apolo y Carga Camión de eflow.",
    procesos: ["CEDI-02", "CEDI-03", "CEDI-04", "XDK-01", "XDK-02"] },
];

// Reglas operativas tomadas de los procedimientos (codigo → abre la ficha)
export const REGLAS_OPERATIVAS = [
  { regla: "Horario de corte: 3:30 p. m. para rutas GAM y 5:30 p. m. para rutas rurales.", cliente: "COFERSA", codigo: "CEDI-01" },
  { regla: "Todo pedido de COFERSA debe pasar por Torre de Control (la mercancía del mesanín va por la banda de su ruta y muelle).", cliente: "COFERSA", codigo: "CEDI-01" },
  { regla: "Se crean primero los viajes de rutas rurales y después los de GAM; no se mezclan rutas salvo que la observación del pedido lo permita.", cliente: "COFERSA", codigo: "CEDI-01" },
  { regla: "Todo viaje de material pesado se asigna a la puerta 29, sin importar la banda.", cliente: "COFERSA", codigo: "CEDI-01" },
  { regla: "Los pedidos incompletos por falta de stock se envían el mismo día con prioridad alta.", cliente: "COFERSA", codigo: "CEDI-01" },
  { regla: "Unidades pedidas, preparadas y chequeadas deben coincidir al 100 % (Comparación Alistó vs Packing).", cliente: "COFERSA", codigo: "CEDI-01" },
  { regla: "En el alisto no se combinan rutas dentro de un mismo pedido: el palet debe ser de la ruta asignada.", cliente: "COFERSA", codigo: "CEDI-05" },
  { regla: "La factura se envía a Hacienda antes de despachar; con la copia impresa el despacho queda habilitado.", cliente: "COFERSA", codigo: "CEDI-07" },
  { regla: "EPA no tiene banda ni mesanín: su alistamiento no pasa por Torre de Control.", cliente: "EPA", codigo: "CEDI-02" },
  { regla: "Programación semanal: los lunes ingresan todos los pedidos de tienda, con prioridad a los suministros.", cliente: "EPA", codigo: "CEDI-02" },
  { regla: "Una venta puntual (pagada por adelantado en tienda) tiene prioridad sobre cualquier otro pedido.", cliente: "EPA", codigo: "CEDI-02" },
  { regla: "El despacho a tiendas inicia diariamente a las 5:00 a. m.; cada tarima lleva dos fotografías (esquina y general) como respaldo ante reclamos.", cliente: "EPA", codigo: "CEDI-04" },
  { regla: "En cross-docking el avance mínimo aceptable del expediente en eflow es 99 %; el cliente decide si cierra el expediente con sobrantes o mermas.", cliente: "EPA", codigo: "CEDI-03" },
  { regla: "Los choferes con devoluciones llegan siempre a la puerta 10; sin boleta que coincida con lo entregado, no se recibe.", cliente: "COFERSA", codigo: "CEDI-14" },
  { regla: "Solo aplican para garantía las marcas Eagle, Bticino, Schneider, Lorenzetti, Coflex, Fanal, 3M y Henkel (acuerdo COFERSA–OLO).", cliente: "COFERSA", codigo: "CEDI-14" },
  { regla: "La mercancía de mesanín no se ingresa en el mismo palet que la de la zona baja.", cliente: "COFERSA", codigo: "CEDI-14" },
];

// Reglas FLOW de la Torre de Control (Seguridad › Reglas del sistema). El valor
// de ADMPASS es una contraseña y no se muestra.
export const REGLAS_WMH = [
  ["ADMPASS", "Contraseña para procesos que requieren autorización (valor oculto)."],
  ["MECALUX", "Indica si el cliente usa interfaces de Mecalux."],
  ["MENUDENCIAORDERS", "Indica expediciones de menudencia (texto truncado en la captura)."],
  ["PROGRESSTYPE", "Tipo de trabajo que determina el avance de un viaje (valor CHEQDK)."],
  ["RESTRICTACTIVITIES", "Habilita el flujo de inserción de actividades (texto truncado en la captura)."],
  ["USECARGACAMION", "Valida la carga del camión al cerrar el viaje."],
  ["USECHEQUEO", "Indica si usa chequeo."],
  ["USEINCLINEBELT", "Pide una bajada de cinta transportadora al crear el viaje."],
];

// Mecanismos para conectar o parametrizar eflow / WMH (se suman a los de Softland)
export const EXTENSION_EFLOW = [
  { tipo: "Interfaz ERP → WMS", detalle: "Las órdenes del ERP entran a eflow y se revisan con «Consultar Interfaz» en Documentos › Ordenes de Recepción.", vista: { tab: "ops", view: "wms", screen: "screen_documentos__ordenes_de_recepcion" } },
  { tipo: "Staging eflow → WMH", detalle: "Torre de Control lee de tablas ext_tms_* (expediciones, clientes, compañías, choferes, pedido-factura) cargadas desde EFLOW_OLO.", vista: { tab: "integrations", cat: "wmh_cr" } },
  { tipo: "Reglas FLOW (WMH)", detalle: "Parámetros de negocio editables sin desplegar código (Seguridad › Reglas del sistema): 8 reglas, valor en «Rango alfanumérico 1».", vista: { tab: "ops", view: "wmh", wmhScreen: "seguridad_reglas_sistema" } },
  { tipo: "Reglas de almacén y compañía (eflow)", detalle: "Seguridad › Reglas Almacén y Reglas Compañía parametrizan el comportamiento por almacén y por compañía.", vista: { tab: "ops", view: "wms", screen: "screen_seguridad__reglas_almacen" } },
  { tipo: "Carga por archivo", detalle: "Ajustes Masivos («Cargar Archivo») e Impresión de Etiquetas EAN («Impresión Archivo») aceptan archivos externos.", vista: { tab: "ops", view: "wms", screen: "screen_inventario__ajustes_masivos" } },
  { tipo: "Exportación de reportes", detalle: "Los 29 reportes del WMS y los grids de WMH y del SORTER exportan a Excel / PDF: base de los controles manuales.", vista: { tab: "ops", view: "wms" } },
  { tipo: "Procedimientos y funciones SQL", detalle: "Stored procedures y funciones reales en WMH (CR) y Softland (VE), más triggers de negocio; ver Backbone SQL.", vista: { tab: "integrations", view: "backbone" } },
  { tipo: "Middleware eIntegra", detalle: "Capa de integración con bases propias por cliente (EINTEGRA_COFERSA, EINTEGRA_EPA y EINTEGRA_MAYOREO en CR; eIntegra VE).", vista: { tab: "integrations" } },
];

// Fuentes del levantamiento: qué aporta cada una y dónde se ve
export const FUENTES = [
  { fuente: "Informe Final Diagnóstico de Procesos OLO", origen: "Cámara de Industrias (CICR) · dic. 2024", aporta: "30 procesos del modelo BPA con madurez, prioridad y dueño", vista: { tab: "bpa" } },
  { fuente: "Manuales de Softland", origen: "17 manuales del proveedor", aporta: "Módulos del ERP, integraciones intra-suite, puntos de extensión", vista: { tab: "softland" } },
  { fuente: "Manual Softland ERP de OLO", origen: "Compañía OVERSEAS · levantado en modo consulta el 25/09/2026", aporta: "Menús de los 14 módulos y 149 pantallas con captura (CI, CO, FA, CC, CP, DE); capturas privadas porque muestran datos reales", vista: { tab: "softland", view: "manual" } },
  { fuente: "Plan de trabajo: Integración WMS – OLO – 3PL Softland", origen: "Presentación del proyecto · febrero 2026", aporta: "Fases y cronograma de la integración con Softland (24 feb – jul 2026, sobre SQL Server): sus entregables de análisis funcional y diseño técnico deberían cerrar la brecha Softland ↔ eflow", vista: { tab: "context" } },
  { fuente: "Guías de configuración eflow (ePRAC)", origen: "Guía de configuración por capítulos", aporta: "Tablas de configuración (almacenes, zonas, rutas y secuencias de picking)", vista: { tab: "integrations", cat: "efw_config" } },
  { fuente: "Crawl de eflow WMS", origen: "App en vivo · 23/09/2026", aporta: "122 pantallas, campos, botones, columnas y navegación con captura", vista: { tab: "ops", view: "wms" } },
  { fuente: "Levantamiento de Control Tower", origen: "App en vivo · 22/09/2026", aporta: "Mapeo funcional, datos reales por columna, modelo de datos y recomendaciones OMS/TMS", vista: { tab: "ops", view: "wmh" } },
  { fuente: "Manual de Usuario Control Tower (WMH)", origen: "Septiembre 2026", aporta: "17 pantallas con captura y el flujo operativo típico", vista: { tab: "ops", view: "wmh", wmhScreen: "dashboard" } },
  { fuente: "Manual de Usuario SORTER CLIRO", origen: "Mecalux · septiembre 2026", aporta: "12 pantallas con captura y el flujo de cross-docking de EPA", vista: { tab: "ops", view: "sorter" } },
  { fuente: "Procedimientos operativos del CEDI", origen: "14 procedimientos · septiembre 2026", aporta: "Objetivo, alcance, responsables, pasos, registros y no conformidades de CEDI-01–CEDI-14", vista: { tab: "olo-arch" } },
  { fuente: "Manuales de usuario del CEDI", origen: "10 manuales con capturas del handheld", aporta: "Pantallas y opciones usadas en cada procedimiento", vista: { tab: "olo-arch" } },
  { fuente: "Mapa de la app handheld", origen: "Captura en teléfono de eFlow WMS HH 3.1.73.1 (25/09/2026): 23 pantallas con su jerarquía de UI", aporta: "Menú completo del handheld, campos de escaneo, datos que muestra y opciones de cada pantalla", vista: { tab: "ops", view: "hh" } },
  { fuente: "Diagramas de flujo (drawio)", origen: "14 diagramas, uno por proceso", aporta: "Decisiones y secuencia de cada procedimiento", vista: { tab: "olo-arch" } },
  { fuente: "Mapeo del alistamiento COFERSA", origen: "23/09/2026", aporta: "Flujo integrado eflow ↔ Torre de Control paso a paso", vista: { tab: "ops", view: "wmh" } },
  { fuente: "AppOLO (Desk y móvil)", origen: "Código de ambos repositorios, Firestore oloos-bd y Supabase AppOLO leídos en vivo (solo estructura) · 16/11/2026", aporta: "49 módulos en 16 áreas, 9 procesos de punta a punta, 49 colecciones de Firestore y 37 tablas de Supabase con sus campos y relaciones, 80 funciones SQL, 43 Cloud Functions e integraciones con SRO y BIT2", vista: { tab: "ops", view: "appolo" } },
  { fuente: "Manual de uso de AppOLO móvil", origen: "Recorrido de la app 9.3.3 en la bodega CLIRO · 13/11/2026 (Manuales_AppOLO_CLIRO.pptx)", aporta: "16 manuales con 82 capturas (nombres tapados, bucket privado), simulador de casetilla y hallazgos", vista: { tab: "ops", view: "appolo", sub: "manual" } },
  { fuente: "Esquemas de base de datos", origen: "Extracción directa de las bases", aporta: "Tablas, claves y relaciones FK de eflow, WMH, SRO, SCO y Venezuela", vista: { tab: "integrations" } },
  { fuente: "Backbone SQL", origen: "Metadata SQL Server · 28/08/2026", aporta: "Procedimientos, funciones y triggers reales por instancia", vista: { tab: "integrations", view: "backbone" } },
];

// Acceso del usuario de integración (usr_crw_integration_olo) a cada base, tras el
// refresco de permisos del 25/09/2026 (validado con schema_watch). estado:
// lectura | sin_permiso | sin_estructura | offline | no_entregado | no_solicitado
export const ACCESOS_BD = [
  { base:"EFLOW_OLO", instancia:"eFlow PROD CR", pais:"Costa Rica", estado:"lectura", nota:"La estructura real del WMS de OLO; tiene 10 tablas nuevas desde el último mapeo (REPI y EXCO, 24–25/09/2026)" },
  { base:"EFLOW_HISTORY", instancia:"eFlow PROD CR", pais:"Costa Rica", estado:"lectura", nota:"40 tablas" },
  { base:"EINTEGRA_COFERSA · EINTEGRA_EPA · EINTEGRA_MAYOREO", instancia:"eFlow PROD CR", pais:"Costa Rica", estado:"lectura", nota:"10 · 31 · 24 tablas (middleware eIntegra)" },
  { base:"EFLOW_WMH · QA_MAYOREO_EFLOW", instancia:"eFlow QA CR", pais:"Costa Rica", estado:"lectura", nota:"34 · 24 tablas" },
  { base:"MAR (Softland de Cofersa)", instancia:"Softland QA CR", pais:"Costa Rica", estado:"lectura", nota:"Diccionario erpadmin del cliente Cofersa: menú, tablas y entidades" },
  { base:"EFLOW_BEVAL · EFLOW_FEBECA · EFLOW_SILLACA", instancia:"eFlow PROD VE", pais:"Venezuela", estado:"lectura", nota:"Esquemas de Venezuela" },
  { base:"SOFTLAND (compañía OVERSEAS)", instancia:"Softland de OLO · 10.17.224.40", pais:"Costa Rica", estado:"no_solicitado", nota:"El ERP propio de OLO: documentado con capturas, pero la base no está en la solicitud de usuario" },
  { base:"OLO_INTERFACE y demás bases de Softland QA CR (salvo MAR)", instancia:"Softland QA CR", pais:"Costa Rica", estado:"sin_permiso", nota:"" },
  { base:"WMS_WAREHOUSE", instancia:"eFlow PROD CR", pais:"Costa Rica", estado:"sin_permiso", nota:"" },
  { base:"QA_EFLOW_OLO · QA_EINTEGRA_CONFIG · OLO_CLIRO_EFLOW · HSAPRUEBA", instancia:"eFlow QA CR", pais:"Costa Rica", estado:"offline", nota:"Las bases están fuera de línea (no es un tema de permisos)" },
  { base:"SOFTLANDQA (Beval, Febeca, Sillaca, Trexa, Prisma)", instancia:"Softland QA VE", pais:"Venezuela", estado:"sin_permiso", nota:"Sin menú ni diccionario del Softland de Venezuela" },
  { base:"EFLOW_BEVAL · EFLOW_FEBECA · EINTEGRA_CONFIG_MAYOREO", instancia:"eFlow QA VE", pais:"Venezuela", estado:"sin_permiso", nota:"" },
  { base:"EFLOW_HISTORY", instancia:"eFlow QA VE", pais:"Venezuela", estado:"sin_estructura", nota:"Conecta, pero sin permiso para leer la estructura" },
  { base:"Firestore oloos-bd (AppOLO)", instancia:"Firebase · Google Cloud", pais:"Costa Rica · Venezuela", estado:"lectura", nota:"Solo estructura: nombres y tipos de campo de una muestra y conteos (16/11/2026)" },
  { base:"Supabase AppOLO", instancia:"Supabase · us-east-2", pais:"Costa Rica", estado:"lectura", nota:"Catálogo en vivo: 37 tablas, 80 funciones, 44 triggers (16/11/2026)" },
  { base:"Softland PRD CR / VE y Softland SCH CR", instancia:"—", pais:"Costa Rica · Venezuela", estado:"no_entregado", nota:"Estaban en la solicitud original" },
];
export const ESTADO_ACCESO = {
  lectura:{ label:"Lectura", color:"#15803d" }, sin_permiso:{ label:"Sin permiso", color:"#b91c1c" }, sin_estructura:{ label:"Sin estructura", color:"#c2410c" },
  offline:{ label:"Fuera de línea", color:"#64748b" }, no_entregado:{ label:"No entregado", color:"#7c3aed" }, no_solicitado:{ label:"No solicitado", color:"#b45309" },
};
