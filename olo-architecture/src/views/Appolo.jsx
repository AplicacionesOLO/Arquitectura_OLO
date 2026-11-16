// ═══════════════════════════════════════════════════════════════════════════
// VISTA · AppOLO — la app propia de OLO: AppOLO Desk (web) y AppOLO móvil.
// Se reparte en tres lugares del BPA:
// · Operación › AppOLO (AppoloOperacion): áreas y módulos, manual de uso del
//   móvil, procesos de punta a punta, integraciones con otros sistemas, hallazgos
// · Integraciones › AppOLO (AppoloFunciones): procedimientos y funciones
// · Relaciones de sistemas (AppoloDatos): tablas, colecciones y linaje
// Datos: appolo.js / appolo_schemas.js, generados del código de ambos repos y
// de las bases en vivo.
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { APPOLO } from "../data/appolo.js";
import { APPOLO_SCHEMAS } from "../data/appolo_schemas.js";
import { AppoloManualView, APPOLO_MANUAL, ACCENT_APPOLO } from "./AppoloManualView.jsx";
import { DESIGN } from "../data/constants.js";
import { useNav } from "../lib/nav.js";

const PLAT = { desk:{ label:"Desk", color:"#2563eb" }, movil:{ label:"Móvil", color:"#089f8a" }, ambas:{ label:"Desk + Móvil", color:"#7c3aed" } };
const th = { textAlign:"left", fontSize:10.5, fontWeight:700, color:DESIGN.muted, letterSpacing:"0.06em", textTransform:"uppercase", padding:"8px 10px", borderBottom:`1px solid ${DESIGN.border}`, background:DESIGN.sunken };
const td = { fontSize:12.5, color:DESIGN.ink, padding:"7px 10px", borderBottom:`1px solid ${DESIGN.border}`, verticalAlign:"top", lineHeight:1.45 };
const mono = { fontFamily:"'Courier New', monospace", fontSize:11.5 };
const etiqueta = { fontSize:10, fontWeight:700, color:DESIGN.muted, letterSpacing:"0.07em", textTransform:"uppercase", margin:"12px 0 5px" };
const caja = { background:"#fff", border:`1px solid ${DESIGN.border}`, borderRadius:10, padding:"12px 14px" };

function Plat({ p }) {
  const x = PLAT[p] || { label:p, color:DESIGN.muted };
  return <span style={{ fontSize:10.5, fontWeight:700, color:x.color, background:x.color + "14", border:`1px solid ${x.color}40`, borderRadius:5, padding:"1px 7px", whiteSpace:"nowrap" }}>{x.label}</span>;
}

// Nombre de colección/tabla tal como lo cita el mapa funcional → tabla del esquema
function enEsquema(nombre) {
  const n = String(nombre).split(/[\s(:]/)[0].replace(/\/\{?[\w-]*\}?\//g, "/").replace(/\/$/, "");
  for (const [k, s] of Object.entries(APPOLO_SCHEMAS)) {
    if (s.TABLE_DEFS[n]) return { cat:k, table:n };
    const sub = n.split("/").pop();
    if (s.TABLE_DEFS[sub]) return { cat:k, table:sub };
  }
  return null;
}

function Chips({ items, color, onClick }) {
  return <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>{items.map((it, i) => {
    const dest = onClick && enEsquema(it);
    return <span key={i} onClick={dest ? () => onClick(dest) : undefined} title={dest ? "Ver en el esquema de datos (Integraciones)" : undefined}
      style={{ fontSize:11, color, background:color + "10", border:`1px solid ${color}33`, borderRadius:5, padding:"2px 7px", cursor:dest ? "pointer" : "default", fontFamily:dest ? "'Courier New', monospace" : DESIGN.font }}>{it}{dest ? " ↗" : ""}</span>;
  })}</div>;
}

export function AppoloOperacion({ focus }) {
  const [vista, setVista] = useState(focus?.sub || "modulos");
  const [modulo, setModulo] = useState(focus?.modulo || null);
  const [manualId, setManualId] = useState(focus?.manual || null);
  const [focoVisto, setFocoVisto] = useState(focus);
  if (focus !== focoVisto) { setFocoVisto(focus); if (focus?.sub) setVista(focus.sub); if (focus?.modulo) setModulo(focus.modulo); if (focus?.manual !== undefined) setManualId(focus.manual); }
  const abrirManual = id => { setManualId(id); setVista("manual"); };
  const nMod = APPOLO.areas.reduce((n, a) => n + a.modulos.length, 0);
  const TABS = [["modulos", `Áreas y módulos · ${nMod}`], ["manual", `Manual de uso (móvil) · ${APPOLO_MANUAL.modulos.length}`], ["procesos", `Procesos de punta a punta · ${APPOLO.procesos.length}`],
    ["integraciones", `Integraciones · ${APPOLO.integraciones.length}`], ["hallazgos", "Hallazgos"]];
  return <div>
    <Encabezado/>
    <div style={{ display:"flex", gap:6, flexWrap:"wrap", margin:"14px 0 16px" }}>
      {TABS.map(([id, label]) => { const on = vista === id;
        return <button key={id} onClick={() => setVista(id)} style={{ padding:"7px 14px", borderRadius:8, border:`1px solid ${on ? DESIGN.ink : DESIGN.border}`, background:on ? DESIGN.ink : "#fff", color:on ? "#fff" : DESIGN.inkSoft, fontWeight:on ? 700 : 500, fontSize:12.5, cursor:"pointer", fontFamily:DESIGN.font }}>{label}</button>; })}
    </div>
    {vista === "modulos" ? <Modulos sel={modulo} setSel={setModulo} abrirManual={abrirManual}/>
      : vista === "manual" ? <AppoloManualView moduloId={manualId} setModuloId={setManualId}/>
      : vista === "procesos" ? <Procesos abrirManual={abrirManual}/>
      : vista === "integraciones" ? <Integraciones/>
      : <Hallazgos abrirManual={abrirManual}/>}
  </div>;
}

function Encabezado() {
  const { desk, movil } = APPOLO.apps;
  return <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))", gap:10 }}>
    {[["desk", desk], ["movil", movil]].map(([k, a]) => <div key={k} style={{ ...caja, borderTop:`3px solid ${PLAT[k].color}` }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}><b style={{ fontSize:14, color:DESIGN.ink }}>{a.nombre}</b><Plat p={k}/>{a.version && <span style={{ fontSize:11, color:DESIGN.muted }}>{a.version}</span>}</div>
      <div style={{ fontSize:12.5, color:DESIGN.inkSoft, lineHeight:1.5, marginTop:6 }}>{a.resumen}</div>
      <div style={{ fontSize:11.5, color:DESIGN.muted, lineHeight:1.5, marginTop:6 }}><b>Tecnología:</b> {a.tecnologia}</div>
      {a.hosting && <div style={{ fontSize:11.5, color:DESIGN.muted, lineHeight:1.5 }}><b>Publicación:</b> {a.hosting}</div>}
    </div>)}
    <div style={{ gridColumn:"1 / -1", fontSize:11.5, color:DESIGN.muted }}>Fuente: {APPOLO.fuente}</div>
  </div>;
}

function Modulos({ sel, setSel, abrirManual }) {
  const { navigate } = useNav();
  const [area, setArea] = useState(() => APPOLO.areas.find(a => a.modulos.some(m => m.id === sel))?.id || APPOLO.areas[0].id);
  const [plat, setPlat] = useState("*");
  const A = APPOLO.areas.find(a => a.id === area);
  const mods = A.modulos.filter(m => plat === "*" || m.plataforma === plat || m.plataforma === "ambas");
  const m = A.modulos.find(x => x.id === sel);
  const irEsquema = d => navigate({ tab:"relaciones", cat:d.cat, table:d.table });
  return <div style={{ display:"flex", gap:14, alignItems:"flex-start", flexWrap:"wrap" }}>
    <nav style={{ width:230, flexShrink:0, background:"#fff", border:`1px solid ${DESIGN.border}`, borderRadius:10, overflow:"hidden" }}>
      {APPOLO.areas.map(a => { const on = a.id === area;
        return <button key={a.id} onClick={() => { setArea(a.id); setSel(null); }} style={{ display:"flex", justifyContent:"space-between", gap:6, width:"100%", textAlign:"left", padding:"8px 12px", border:"none", borderLeft:`3px solid ${on ? ACCENT_APPOLO : "transparent"}`, borderBottom:`1px solid ${DESIGN.sunken2}`, background:on ? ACCENT_APPOLO + "10" : "#fff", cursor:"pointer", fontFamily:DESIGN.font, fontSize:12.5, fontWeight:on ? 700 : 500, color:on ? DESIGN.ink : DESIGN.inkSoft }}>
          <span>{a.nombre}</span><span style={{ fontSize:10.5, color:DESIGN.muted }}>{a.modulos.length}</span></button>; })}
    </nav>
    <div style={{ flex:1, minWidth:300 }}>
      <div style={{ fontSize:13, color:DESIGN.inkSoft, lineHeight:1.55, marginBottom:10 }}><b style={{ color:DESIGN.ink }}>{A.nombre}.</b> {A.descripcion}</div>
      <div style={{ display:"flex", gap:5, marginBottom:10 }}>
        {[["*", "Todas"], ["desk", "Desk"], ["movil", "Móvil"]].map(([k, l]) => <button key={k} onClick={() => setPlat(k)} style={{ fontSize:11.5, padding:"3px 10px", borderRadius:6, border:`1px solid ${plat === k ? DESIGN.ink : DESIGN.border}`, background:plat === k ? DESIGN.ink : "#fff", color:plat === k ? "#fff" : DESIGN.inkSoft, cursor:"pointer", fontFamily:DESIGN.font }}>{l}</button>)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:8 }}>
        {mods.map(x => { const on = x.id === sel;
          return <div key={x.id} onClick={() => setSel(on ? null : x.id)} style={{ ...caja, cursor:"pointer", borderColor:on ? ACCENT_APPOLO : DESIGN.border, background:on ? ACCENT_APPOLO + "08" : "#fff" }}>
            <div style={{ display:"flex", justifyContent:"space-between", gap:6, alignItems:"flex-start" }}><b style={{ fontSize:13, color:DESIGN.ink }}>{x.nombre}</b><Plat p={x.plataforma}/></div>
            <div style={{ fontSize:12, color:DESIGN.inkSoft, lineHeight:1.45, marginTop:5, display:"-webkit-box", WebkitLineClamp:3, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{x.que_hace}</div>
            {x.manual && <div style={{ fontSize:11, color:ACCENT_APPOLO, fontWeight:700, marginTop:5 }}>📘 Con manual de uso</div>}
          </div>; })}
      </div>
      {m && <div style={{ ...caja, marginTop:12, borderLeft:`4px solid ${ACCENT_APPOLO}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", gap:8, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}><b style={{ fontSize:15, color:DESIGN.ink }}>{m.nombre}</b><Plat p={m.plataforma}/></div>
          <div style={{ display:"flex", gap:6 }}>
            {m.manual && <button onClick={() => abrirManual(m.manual)} style={{ fontSize:12, fontWeight:700, color:"#fff", background:ACCENT_APPOLO, border:"none", borderRadius:7, padding:"5px 11px", cursor:"pointer", fontFamily:DESIGN.font }}>Abrir el manual de uso</button>}
            <button onClick={() => setSel(null)} style={{ background:"none", border:"none", color:DESIGN.muted, cursor:"pointer", fontSize:15 }}>✕</button>
          </div>
        </div>
        <div style={{ fontSize:13, color:DESIGN.inkSoft, lineHeight:1.55, marginTop:8 }}>{m.que_hace}</div>
        {m.rutas_desk?.length > 0 && <><div style={etiqueta}>Rutas en Desk</div><Chips items={m.rutas_desk} color="#2563eb"/></>}
        {m.pantallas_movil?.length > 0 && <><div style={etiqueta}>Pantallas en el móvil</div><Chips items={m.pantallas_movil} color="#089f8a"/></>}
        {m.roles_permisos?.length > 0 && <><div style={etiqueta}>Roles y permisos</div><Chips items={m.roles_permisos} color="#7c3aed"/></>}
        {m.datos?.firestore?.length > 0 && <><div style={etiqueta}>Firestore (oloos-bd)</div><Chips items={m.datos.firestore} color="#d97706" onClick={irEsquema}/></>}
        {m.datos?.supabase?.length > 0 && <><div style={etiqueta}>Supabase</div><Chips items={m.datos.supabase} color="#16a34a" onClick={irEsquema}/></>}
        {m.datos?.externos?.length > 0 && <><div style={etiqueta}>Otros sistemas</div><Chips items={m.datos.externos} color="#0891b2"/></>}
        {m.estados?.length > 0 && <><div style={etiqueta}>Estados</div><ul style={{ margin:0, paddingLeft:18, fontSize:12, color:DESIGN.inkSoft, lineHeight:1.5 }}>{m.estados.map((e, i) => <li key={i}>{e}</li>)}</ul></>}
        {m.archivos?.length > 0 && <details style={{ marginTop:10 }}><summary style={{ fontSize:11.5, color:DESIGN.muted, cursor:"pointer" }}>Archivos del código ({m.archivos.length})</summary>
          <div style={{ display:"grid", gap:2, marginTop:5 }}>{m.archivos.map((f, i) => <span key={i} style={{ ...mono, color:DESIGN.inkSoft }}>{f}</span>)}</div></details>}
      </div>}
    </div>
  </div>;
}

function Procesos({ abrirManual }) {
  const [sel, setSel] = useState(APPOLO.procesos[0]?.id);
  const p = APPOLO.procesos.find(x => x.id === sel);
  return <div>
    <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:12 }}>
      {APPOLO.procesos.map(x => { const on = x.id === sel;
        return <button key={x.id} onClick={() => setSel(x.id)} style={{ fontSize:12, padding:"5px 11px", borderRadius:7, border:`1px solid ${on ? ACCENT_APPOLO : DESIGN.border}`, background:on ? ACCENT_APPOLO : "#fff", color:on ? "#fff" : DESIGN.inkSoft, cursor:"pointer", fontFamily:DESIGN.font, fontWeight:on ? 700 : 500 }}>{x.nombre}</button>; })}
    </div>
    {p && <div style={{ ...caja, padding:0, overflow:"hidden" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 14px", gap:8, flexWrap:"wrap" }}>
        <b style={{ fontSize:14 }}>{p.nombre} · {p.pasos.length} pasos</b>
        {p.manual && <button onClick={() => abrirManual(p.manual)} style={{ fontSize:12, fontWeight:700, color:"#fff", background:ACCENT_APPOLO, border:"none", borderRadius:7, padding:"5px 11px", cursor:"pointer", fontFamily:DESIGN.font }}>Ver el manual paso a paso</button>}
      </div>
      <div style={{ overflowX:"auto" }}><table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead><tr>{["#", "Quién", "Dónde", "Qué hace", "Dato que cambia", "Otro sistema"].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
        <tbody>{p.pasos.map(s => <tr key={s.n}>
          <td style={{ ...td, fontWeight:700, color:ACCENT_APPOLO }}>{s.n}</td>
          <td style={td}>{s.quien}</td>
          <td style={td}>{s.plataforma && <Plat p={s.plataforma}/>}<div style={{ fontSize:11.5, color:DESIGN.muted, marginTop:3 }}>{s.pantalla}</div></td>
          <td style={td}>{s.accion}</td>
          <td style={{ ...td, ...mono, color:DESIGN.inkSoft }}>{s.dato}</td>
          <td style={td}>{s.sistema_externo || "—"}</td>
        </tr>)}</tbody>
      </table></div>
    </div>}
  </div>;
}

// Relaciones de sistemas › AppOLO: lista de tablas/colecciones del esquema y linaje con otras bases
export function AppoloDatos({ cat, onTabla }) {
  const [q, setQ] = useState("");
  return <div style={{ display:"grid", gap:14 }}>
    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar colección, tabla o campo…" style={{ padding:"8px 12px", border:`1px solid ${DESIGN.borderStrong}`, borderRadius:8, fontSize:13, fontFamily:DESIGN.font, maxWidth:420 }}/>
    {Object.entries(APPOLO_SCHEMAS).filter(([k]) => k === cat).map(([cat, s]) => {
      const filas = Object.entries(s.TABLE_DEFS).filter(([n, d]) => !q || n.toLowerCase().includes(q.toLowerCase()) || d.cols.some(c => c.toLowerCase().includes(q.toLowerCase())) || (d.desc || "").toLowerCase().includes(q.toLowerCase()));
      return <div key={cat} style={{ ...caja, padding:0, overflow:"hidden" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:8, padding:"10px 14px", flexWrap:"wrap" }}>
          <div><b style={{ fontSize:14 }}>{s.titulo}</b><div style={{ fontSize:11.5, color:DESIGN.muted, marginTop:2 }}>{s.subtitulo}</div></div>
        </div>
        <div style={{ overflowX:"auto", maxHeight:480, overflowY:"auto" }}><table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr>{["Grupo", s.unidad === "documentos" ? "Colección" : "Tabla", "Para qué sirve", "Campos", s.unidad === "documentos" ? "Docs" : "Filas"].map(h => <th key={h} style={{ ...th, position:"sticky", top:0 }}>{h}</th>)}</tr></thead>
          <tbody>{filas.map(([n, d]) => <tr key={n} onClick={() => onTabla(n)} title="Ver la tabla en el diagrama" style={{ cursor:"pointer" }}>
            <td style={{ ...td, fontSize:11.5, color:s.COLORS[n] }}>{s.GROUPS[d.grupo]?.label}</td>
            <td style={{ ...td, ...mono, fontWeight:700 }}>{n}</td>
            <td style={{ ...td, color:DESIGN.inkSoft }}>{d.desc}</td>
            <td style={{ ...td, textAlign:"right" }}>{d.cols.length + 1}</td>
            <td style={{ ...td, textAlign:"right" }}>{d.conteo != null ? d.conteo.toLocaleString("es-CR") : "—"}</td>
          </tr>)}</tbody>
        </table></div>
      </div>;
    })}
    {cat === "appolo_fs" && <Lista titulo="Linaje: campos de Firestore que apuntan a otra base (SRO, Supabase AppOLO, BIT2)" filas={APPOLO.cruces.filter(c => !q || JSON.stringify(c).toLowerCase().includes(q.toLowerCase()))}
      cols={[["de", "Campo en Firestore", { ...mono, fontWeight:700 }], ["a", "Apunta a"], ["tipo", "Cardinalidad"]]}/>}
  </div>;
}

function Lista({ titulo, filas, cols }) {
  if (!filas?.length) return null;
  return <div style={{ ...caja, padding:0, overflow:"hidden" }}>
    <div style={{ padding:"10px 14px" }}><b style={{ fontSize:14 }}>{titulo}</b> <span style={{ fontSize:11.5, color:DESIGN.muted }}>· {filas.length}</span></div>
    <div style={{ overflowX:"auto", maxHeight:520, overflowY:"auto" }}><table style={{ width:"100%", borderCollapse:"collapse" }}>
      <thead><tr>{cols.map(([, h]) => <th key={h} style={{ ...th, position:"sticky", top:0 }}>{h}</th>)}</tr></thead>
      <tbody>{filas.map((f, i) => <tr key={i}>{cols.map(([k, , estilo]) => <td key={k} style={{ ...td, ...(estilo || {}) }}>{Array.isArray(f[k]) ? f[k].join(", ") : f[k] ?? "—"}</td>)}</tr>)}</tbody>
    </table></div>
  </div>;
}

// Integraciones › AppOLO: procedimientos, funciones, triggers, cron, edge functions y bit2-api
export function AppoloFunciones() {
  const F = APPOLO.funciones;
  const [q, setQ] = useState("");
  const filtra = arr => (arr || []).filter(x => !q || JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
  return <div style={{ display:"grid", gap:14 }}>
    <div style={{ fontSize:12.5, color:DESIGN.inkSoft, lineHeight:1.55, background:"#f0fdfa", border:"1px solid #99f6e4", borderLeft:`3px solid ${ACCENT_APPOLO}`, borderRadius:8, padding:"9px 14px" }}>
      <b style={{ color:DESIGN.ink }}>AppOLO (Desk y móvil)</b> — lo que corre en el servidor: Cloud Functions de Firebase, funciones y procedimientos de Supabase (RPC), triggers, tareas programadas, la Edge Function de Ops 3D y la API del reloj BIT2. Las tablas y relaciones están en Relaciones de sistemas; los módulos y el manual, en Operación › AppOLO.
    </div>
    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar función, tabla o colección…" style={{ padding:"8px 12px", border:`1px solid ${DESIGN.borderStrong}`, borderRadius:8, fontSize:13, fontFamily:DESIGN.font, maxWidth:420 }}/>
    <Lista titulo="Cloud Functions (Firebase oloos-bd)" filas={filtra(F.cloud)} cols={[["nombre", "Función", { ...mono, fontWeight:700 }], ["repo", "Repo"], ["tipo", "Tipo"], ["que_hace", "Qué hace"], ["lee", "Lee"], ["escribe", "Escribe"], ["externos", "Otros sistemas"]]}/>
    <Lista titulo="Funciones y procedimientos de Supabase (RPC)" filas={filtra(F.sql)} cols={[["nombre", "Función", { ...mono, fontWeight:700 }], ["args", "Parámetros", mono], ["retorna", "Devuelve", mono], ["que_hace", "Qué hace"], ["tablas", "Tablas"], ["llamada_desde", "Se llama desde"]]}/>
    <Lista titulo="Triggers de Supabase" filas={filtra(F.triggers)} cols={[["tabla", "Tabla", mono], ["nombre", "Trigger", { ...mono, fontWeight:700 }], ["evento", "Cuándo"], ["que_hace", "Qué hace"]]}/>
    <Lista titulo="Tareas programadas (cron)" filas={filtra(F.cron)} cols={[["nombre", "Tarea", { ...mono, fontWeight:700 }], ["schedule", "Frecuencia", mono], ["que_hace", "Qué hace"]]}/>
    <Lista titulo="Edge Functions de Supabase" filas={filtra(F.edge)} cols={[["nombre", "Función", { ...mono, fontWeight:700 }], ["que_hace", "Qué hace"], ["tablas", "Tablas"], ["externos", "Otros sistemas"]]}/>
    <Lista titulo="bit2-api · API interna del reloj BIT2 (horas extra y personal)" filas={filtra(F.bit2?.endpoints)} cols={[["metodo", "Método", mono], ["ruta", "Ruta", { ...mono, fontWeight:700 }], ["que_hace", "Qué hace"]]}/>
    <Lista titulo="Objetos de SQL Server (BIT2) que consulta bit2-api" filas={filtra(F.bit2?.sql_server)} cols={[["objeto", "Objeto", { ...mono, fontWeight:700 }], ["tipo", "Tipo"], ["uso", "Uso"]]}/>
    <Lista titulo="Almacenamiento de archivos" filas={filtra(F.storage)} cols={[["donde", "Dónde"], ["ruta", "Bucket / prefijo", { ...mono, fontWeight:700 }], ["uso", "Uso"]]}/>
  </div>;
}

function Integraciones() {
  return <div style={{ display:"grid", gap:14 }}>
    <Lista titulo="Integraciones con otros sistemas" filas={APPOLO.integraciones} cols={[["con", "Con", { fontWeight:700 }], ["direccion", "Dirección"], ["que", "Qué dato y cuándo"], ["donde", "Dónde (código)", mono]]}/>
    <div style={caja}><b style={{ fontSize:14 }}>Multi-empresa: tenants, compañías y bodegas</b><div style={{ fontSize:12.5, color:DESIGN.inkSoft, lineHeight:1.55, marginTop:6, whiteSpace:"pre-wrap" }}>{APPOLO.tenants}</div></div>
    <Lista titulo="Roles" filas={APPOLO.roles} cols={[["rol", "Rol", { ...mono, fontWeight:700 }], ["alcance", "Alcance"]]}/>
    <Lista titulo="Permisos (profiles.permisos)" filas={APPOLO.permisos} cols={[["clave", "Clave", { ...mono, fontWeight:700 }], ["que_habilita", "Qué habilita"]]}/>
    <Lista titulo="Glosario" filas={APPOLO.glosario} cols={[["termino", "Término", { fontWeight:700 }], ["significado", "Significado"]]}/>
  </div>;
}

function Hallazgos({ abrirManual }) {
  return <div style={{ display:"grid", gap:12 }}>
    <div style={{ ...caja, background:"#fffbeb", borderColor:"#fde68a" }}>
      <b style={{ fontSize:13.5 }}>Del recorrido de la app (manual 9.3.3)</b>
      <div style={{ fontSize:12.5, color:DESIGN.inkSoft, marginTop:4 }}>Fallas de la app y pendientes de operación vistos el 13/11/2026. <button onClick={() => abrirManual("hallazgos")} style={{ fontSize:12, fontWeight:700, color:ACCENT_APPOLO, background:"none", border:"none", cursor:"pointer", padding:0 }}>Abrir la lista ↗</button></div>
    </div>
    <div style={caja}><b style={{ fontSize:13.5 }}>Del código y las bases (16/11/2026)</b>
      <ul style={{ margin:"8px 0 0", paddingLeft:18, fontSize:12.5, color:DESIGN.inkSoft, lineHeight:1.55, display:"grid", gap:4 }}>{APPOLO.notas.map((n, i) => <li key={i}>{n}</li>)}</ul>
    </div>
  </div>;
}
