// ═══════════════════════════════════════════════════════════════════════════
// SCHEMA · ERSchemaView — Orquestador de schema ER (sro / sco / efw)
// (previously SROERView)
// ═══════════════════════════════════════════════════════════════════════════
import { useState, useEffect } from "react";
import { SRO_GROUPS, SRO_TABLE_DEFS, SRO_COLORS, SRO_MOD } from "../data/sro.js";
import { SCO_GROUPS, SCO_TABLE_DEFS, SCO_COLORS, SCO_MOD } from "../data/sco.js";
import { EFW_GROUPS, EFW_TABLE_DEFS, EFW_COLORS, EFW_MOD } from "../data/efw.js";
import { EFWBEVAL_GROUPS,   EFWBEVAL_TABLE_DEFS,   EFWBEVAL_COLORS,   EFWBEVAL_MOD   } from "../data/beval_ve.js";
import { EFWFEBECA_GROUPS,  EFWFEBECA_TABLE_DEFS,  EFWFEBECA_COLORS,  EFWFEBECA_MOD  } from "../data/febeca_ve.js";
import { EFWSILLACA_GROUPS, EFWSILLACA_TABLE_DEFS, EFWSILLACA_COLORS, EFWSILLACA_MOD } from "../data/sillaca_ve.js";
import { EFWWMH_GROUPS,    EFWWMH_TABLE_DEFS,    EFWWMH_COLORS,    EFWWMH_MOD    } from "../data/wmh_ve.js";
import { SFLBEVAL_GROUPS, SFLBEVAL_TABLE_DEFS, SFLBEVAL_COLORS, SFLBEVAL_MOD } from "../data/softland_beval_ve.js";
import { SFLFEBECA_GROUPS, SFLFEBECA_TABLE_DEFS, SFLFEBECA_COLORS, SFLFEBECA_MOD } from "../data/softland_febeca_ve.js";
import { SFLSILLACA_GROUPS, SFLSILLACA_TABLE_DEFS, SFLSILLACA_COLORS, SFLSILLACA_MOD } from "../data/softland_sillaca_ve.js";
import { SFLTREXA_GROUPS, SFLTREXA_TABLE_DEFS, SFLTREXA_COLORS, SFLTREXA_MOD } from "../data/softland_trexa_ve.js";
import { SFLPRISMA_GROUPS, SFLPRISMA_TABLE_DEFS, SFLPRISMA_COLORS, SFLPRISMA_MOD } from "../data/softland_prisma_ve.js";
import { WMH_CR_GROUPS, WMH_CR_TABLE_DEFS, WMH_CR_COLORS, WMH_CR_MOD } from "../data/wmh_cr.js";
import { EFW_CONFIG_GROUPS, EFW_CONFIG_TABLE_DEFS, EFW_CONFIG_COLORS, EFW_CONFIG_MOD, EFW_CONFIG_CAPITULOS } from "../data/efw_config.js";
import { FileViewerModal } from "../views/ProcesosOperativosView.jsx";
import { supabase } from "../lib/supabaseClient.js";
import { FileIcon } from "../components/icons.jsx";
import { EINTEGRA_VE_GROUPS, EINTEGRA_VE_TABLE_DEFS, EINTEGRA_VE_COLORS, EINTEGRA_VE_MOD } from "../data/eintegra_ve.js";
import { INTEGRATIONS } from "../data/integrations.js";
import { EREntityCard } from "./EREntityCard.jsx";
import { ERDiagramRelational } from "./ERDiagramRelational.jsx";
import { ERDiagram } from "./ERDiagram.jsx";
import { deriveRowsFromTableDefs } from "./fkUtils.js";
import { KeyIcon, LinkIcon } from "../components/icons.jsx";
import { DESIGN } from "../data/constants.js";
import { PROCESOS } from "../data/procesos_fichas.js";
import { useNav } from "../lib/nav.js";
import { TABLA_PANTALLAS, WMS_INDEX } from "../data/wms_links.js";
import { APPOLO_SCHEMAS } from "../data/appolo_schemas.js";

// Índice inverso tabla → procesos CEDI que la usan (por schema de la ficha).
const PROC_SCHEMA = { efw:"efw", wmh_cr:"wmh_cr" };
function procesosQueUsan(schema, table) {
  const sc = PROC_SCHEMA[schema];
  if (!sc || !table) return [];
  return Object.values(PROCESOS)
    .filter(p => p.tablas.some(t => t.schema === sc && t.tabla === table))
    .map(p => ({ p, t: p.tablas.find(t => t.schema === sc && t.tabla === table) }));
}

export function ERSchemaView({ schema="sro", searchQuery="", overrideRows=null, focusTable=null }) {
  // Esquemas con metadatos por tabla (descripción, tipos, uso en la app): AppOLO
  const X = APPOLO_SCHEMAS[schema];
  const GR  = X ? X.GROUPS : schema==="sco"       ? SCO_GROUPS
            : schema==="efw"       ? EFW_GROUPS
            : schema==="efwbeval"  ? EFWBEVAL_GROUPS
            : schema==="efwfebeca" ? EFWFEBECA_GROUPS
            : schema==="efwsillaca"? EFWSILLACA_GROUPS
            : schema==="efwwmh"    ? EFWWMH_GROUPS
            : schema==="softland_beval" ? SFLBEVAL_GROUPS
            : schema==="softland_febeca" ? SFLFEBECA_GROUPS
            : schema==="softland_sillaca" ? SFLSILLACA_GROUPS
            : schema==="softland_trexa" ? SFLTREXA_GROUPS
            : schema==="softland_prisma" ? SFLPRISMA_GROUPS
            : schema==="wmh_cr"    ? WMH_CR_GROUPS
            : schema==="efw_config" ? EFW_CONFIG_GROUPS
            : schema==="eintegra_ve" ? EINTEGRA_VE_GROUPS
            : SRO_GROUPS;
  const TD  = X ? X.TABLE_DEFS : schema==="sco"       ? SCO_TABLE_DEFS
            : schema==="efw"       ? EFW_TABLE_DEFS
            : schema==="efwbeval"  ? EFWBEVAL_TABLE_DEFS
            : schema==="efwfebeca" ? EFWFEBECA_TABLE_DEFS
            : schema==="efwsillaca"? EFWSILLACA_TABLE_DEFS
            : schema==="efwwmh"    ? EFWWMH_TABLE_DEFS
            : schema==="softland_beval" ? SFLBEVAL_TABLE_DEFS
            : schema==="softland_febeca" ? SFLFEBECA_TABLE_DEFS
            : schema==="softland_sillaca" ? SFLSILLACA_TABLE_DEFS
            : schema==="softland_trexa" ? SFLTREXA_TABLE_DEFS
            : schema==="softland_prisma" ? SFLPRISMA_TABLE_DEFS
            : schema==="wmh_cr"    ? WMH_CR_TABLE_DEFS
            : schema==="efw_config" ? EFW_CONFIG_TABLE_DEFS
            : schema==="eintegra_ve" ? EINTEGRA_VE_TABLE_DEFS
            : SRO_TABLE_DEFS;
  const COL = X ? X.COLORS : schema==="sco"       ? SCO_COLORS
            : schema==="efw"       ? EFW_COLORS
            : schema==="efwbeval"  ? EFWBEVAL_COLORS
            : schema==="efwfebeca" ? EFWFEBECA_COLORS
            : schema==="efwsillaca"? EFWSILLACA_COLORS
            : schema==="efwwmh"    ? EFWWMH_COLORS
            : schema==="softland_beval" ? SFLBEVAL_COLORS
            : schema==="softland_febeca" ? SFLFEBECA_COLORS
            : schema==="softland_sillaca" ? SFLSILLACA_COLORS
            : schema==="softland_trexa" ? SFLTREXA_COLORS
            : schema==="softland_prisma" ? SFLPRISMA_COLORS
            : schema==="wmh_cr"    ? WMH_CR_COLORS
            : schema==="efw_config" ? EFW_CONFIG_COLORS
            : schema==="eintegra_ve" ? EINTEGRA_VE_COLORS
            : SRO_COLORS;
  const MOD = X ? X.MOD : schema==="sco"       ? SCO_MOD
            : schema==="efw"       ? EFW_MOD
            : schema==="efwbeval"  ? EFWBEVAL_MOD
            : schema==="efwfebeca" ? EFWFEBECA_MOD
            : schema==="efwsillaca"? EFWSILLACA_MOD
            : schema==="efwwmh"    ? EFWWMH_MOD
            : schema==="softland_beval" ? SFLBEVAL_MOD
            : schema==="softland_febeca" ? SFLFEBECA_MOD
            : schema==="softland_sillaca" ? SFLSILLACA_MOD
            : schema==="softland_trexa" ? SFLTREXA_MOD
            : schema==="softland_prisma" ? SFLPRISMA_MOD
            : schema==="wmh_cr"    ? WMH_CR_MOD
            : schema==="efw_config" ? EFW_CONFIG_MOD
            : schema==="eintegra_ve" ? EINTEGRA_VE_MOD
            : SRO_MOD;
  const [activeGroups, setActiveGroups] = useState(()=>new Set(Object.keys(GR)));
  const [selectedTable, setSelectedTable] = useState(null);
  const [viewMode, setViewMode] = useState("cards"); // "cards" | "diagram" | "radial"
  const [viewingGuia, setViewingGuia] = useState(null); // capítulo abierto en el visor de PDF
  const { navigate } = useNav();

  // Al cambiar de schema, los keys de GR cambian — resetear selección para no heredar un Set vacío/obsoleto
  useEffect(() => {
    setActiveGroups(new Set(Object.keys(GR)));
    setSelectedTable(null);
  }, [schema]);

  // Foco externo (p. ej. resultado de "Buscar dato" en Relaciones de sistemas).
  useEffect(() => {
    if (focusTable) { setSelectedTable(focusTable); setViewMode("cards"); }
  }, [focusTable, schema]);

  const toggleGroup = (key) => setActiveGroups(prev => {
    const next = new Set(prev);
    next.has(key) ? next.delete(key) : next.add(key);
    return next;
  });

  // overrideRows: para schemas VE que tienen los mismos nombres de tabla que EFW CR
  const namedRows = overrideRows ? overrideRows.filter(r => MOD.has(r.from) || MOD.has(r.to))
                                 : INTEGRATIONS.filter(r => MOD.has(r.from) || MOD.has(r.to));
  // Si el array dedicado de integraciones quedó vacío o con placeholders del
  // codegen que no matchean ninguna tabla real (from/to fuera de MOD), se cae
  // a las FK reales embebidas en TABLE_DEFS en vez de mostrar el diagrama vacío.
  const sroRows = namedRows.length > 0 ? namedRows : deriveRowsFromTableDefs(TD);
  const fkOutMap = {}, fkInMap = {};
  sroRows.forEach(r => {
    fkOutMap[r.from] = (fkOutMap[r.from]||0)+1;
    fkInMap[r.to]    = (fkInMap[r.to]||0)+1;
  });

  const depSet     = new Set();
  const impactSet  = new Set();
  const impact2Set = new Set();

  if (selectedTable) {
    sroRows.forEach(r => {
      if (r.from===selectedTable && r.to!==selectedTable) depSet.add(r.to);
      if (r.to===selectedTable   && r.from!==selectedTable) impactSet.add(r.from);
    });
    sroRows.forEach(r => {
      if (impactSet.has(r.to) && r.from!==selectedTable && !impactSet.has(r.from) && !depSet.has(r.from))
        impact2Set.add(r.from);
    });
  }

  const getRelation = (table) => {
    if (!selectedTable) return null;
    if (table===selectedTable) return "selected";
    if (depSet.has(table))     return "dep";
    if (impactSet.has(table))  return "impact";
    if (impact2Set.has(table)) return "impact2";
    return "none";
  };

  const getConnRows = (table) => {
    if (!selectedTable || table===selectedTable) return [];
    return sroRows.filter(r =>
      (r.from===table && r.to===selectedTable) ||
      (r.to===table   && r.from===selectedTable)
    );
  };

  const selRelated = selectedTable
    ? sroRows.filter(r => r.from===selectedTable || r.to===selectedTable)
    : [];

  const visibleTables = new Set(
    Object.entries(GR)
      .filter(([k]) => activeGroups.has(k))
      .flatMap(([,g]) => g.tables)
  );
  const diagRows = sroRows.filter(r => visibleTables.has(r.from) && visibleTables.has(r.to));

  const btnStyle = (active) => ({
    fontSize:11, fontWeight:active?700:400, padding:"5px 12px", borderRadius:6, border:`1px solid ${active?"#0f172a":"#ddd"}`,
    background:active?"#f1f5f9":"#fff", color:active?"#0f172a":"#666", cursor:"pointer", fontFamily:"inherit",
  });

  return (
    <div style={{ display:"flex", gap:0, alignItems:"flex-start" }}>
      {/* Sidebar de grupos */}
      <div style={{ width:200, minWidth:200, background:"#fff", border:"1px solid #e0e0e0", borderRadius:10, overflow:"hidden", flexShrink:0, position:"sticky", top:20, marginRight:16 }}>
        <div style={{ padding:"10px 14px", borderBottom:"1px solid #f0f0f0", background:"#fafafa", fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.08em", textTransform:"uppercase", display:"flex", justifyContent:"space-between" }}>
          <span>Módulos</span>
          <span style={{ cursor:"pointer", color:"#0f172a" }} onClick={()=>setActiveGroups(prev=>prev.size===Object.keys(GR).length?new Set():new Set(Object.keys(GR)))}>
            {activeGroups.size===Object.keys(GR).length?"Ocultar todos":"Mostrar todos"}
          </span>
        </div>
        {Object.entries(GR).map(([key,g])=>{
          const on = activeGroups.has(key);
          return <button key={key} onClick={()=>toggleGroup(key)} style={{ display:"flex", alignItems:"center", gap:8, width:"100%", padding:"8px 14px", border:"none", borderLeft:`3px solid ${on?g.color:"transparent"}`, background:on?g.color+"0a":"transparent", cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s", textAlign:"left", borderBottom:"1px solid #f5f5f5" }}>
            <span style={{ width:10, height:10, borderRadius:"50%", background:on?g.color:"#ddd", flexShrink:0 }}/>
            <span style={{ fontSize:11, fontWeight:on?700:400, color:on?g.color:"#888", flex:1 }}>{g.label}</span>
            <span style={{ fontSize:10, color:on?g.color:"#bbb", background:on?g.color+"15":"#f0f0f0", padding:"1px 6px", borderRadius:8 }}>{g.tables.length}</span>
          </button>;
        })}
        <div style={{ padding:"10px 14px", borderTop:"1px solid #f0f0f0", fontSize:10, color:"#aaa" }}>
          {[...activeGroups].reduce((s,k)=>s+(GR[k]?.tables.length||0),0)} tablas visibles
        </div>
      </div>

      {/* Contenido principal */}
      {/* Contenido principal: vista a la izquierda + panel de detalle fijo a la derecha
          (sticky) — así el detalle queda visible aunque la tabla elegida esté más abajo. */}
      <div style={{ flex:1, minWidth:0, display:"flex", gap:16, alignItems:"flex-start" }}>
      <div style={{ flex:1, minWidth:0 }}>

        <div style={{ display:"flex", gap:6, marginBottom:14, alignItems:"center" }}>
          <button style={btnStyle(viewMode==="cards")}    onClick={()=>setViewMode("cards")}>⊞ Tarjetas por módulo</button>
          <button style={btnStyle(viewMode==="diagram")}  onClick={()=>setViewMode("diagram")}>⬡ Diagrama Relacional FK</button>
          <button style={btnStyle(viewMode==="radial")}   onClick={()=>setViewMode("radial")}>◎ Diagrama ER Radial</button>
          <span style={{ fontSize:11, color:"#aaa", marginLeft:8 }}>{sroRows.filter(r=>visibleTables.has(r.from)&&visibleTables.has(r.to)).length} relaciones FK visibles</span>
        </div>

        {viewMode==="cards" && Object.entries(GR)
          .filter(([k])=>activeGroups.has(k))
          .map(([key,group])=>(
            <div key={key} style={{ marginBottom:22 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <div style={{ width:12, height:12, borderRadius:"50%", background:group.color }}/>
                <span style={{ fontSize:13, fontWeight:700, color:group.color }}>{group.label}</span>
                <span style={{ fontSize:11, color:"#aaa" }}>· {group.tables.length} tablas</span>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                {group.tables.map(table=>(
                  <EREntityCard key={table}
                    table={table}
                    def={TD[table]}
                    color={group.color}
                    fkOut={fkOutMap[table]||0}
                    fkIn={fkInMap[table]||0}
                    relation={searchQuery&&!table.toLowerCase().includes(searchQuery.toLowerCase())&&!(TD[table]?.cols||[]).some(c=>c.toLowerCase().includes(searchQuery.toLowerCase()))?"none":getRelation(table)}
                    connRows={getConnRows(table)}
                    onClick={()=>setSelectedTable(prev=>prev===table?null:table)}
                  />
                ))}
              </div>
            </div>
          ))
        }

        {viewMode==="diagram" && (
          <ERDiagramRelational
            activeGroups={activeGroups}
            selectedTable={selectedTable}
            setSelectedTable={setSelectedTable}
            getRelation={getRelation}
            sroRows={sroRows}
            GR={GR}
            TD={TD}
            storageKey={`olo-er-${schema}`}
          />
        )}
        {viewMode==="radial" && <ERDiagram rows={diagRows}/>}
      </div>

      {selectedTable && (
        <aside style={{ width:360, flexShrink:0, position:"sticky", top:20, maxHeight:"calc(100vh - 40px)", overflowY:"auto", background:"#fff", border:`1px solid ${COL[selectedTable]}44`, borderLeft:`4px solid ${COL[selectedTable]}`, borderRadius:10, padding:"14px 16px", boxSizing:"border-box" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
            <div style={{ minWidth:0 }}>
              <div style={{ fontFamily:DESIGN.font, fontWeight:700, fontSize:15, color:COL[selectedTable], wordBreak:"break-word" }}>{selectedTable}</div>
              <div style={{ fontSize:11, color:"#888", marginTop:2 }}>{(TD[selectedTable]?.cols||[]).length} columnas · {fkOutMap[selectedTable]||0} FK out · {fkInMap[selectedTable]||0} FK in</div>
            </div>
            <button onClick={()=>setSelectedTable(null)} title="Cerrar" style={{ background:"none", border:"none", cursor:"pointer", color:"#888", fontSize:16, flexShrink:0 }}>✕</button>
          </div>
          {EFW_CONFIG_CAPITULOS[selectedTable] && (
            <button onClick={()=>setViewingGuia(EFW_CONFIG_CAPITULOS[selectedTable])}
              title="Abrir el capítulo de la Guía de Configuración que documenta esta tabla"
              style={{ display:"flex", alignItems:"center", gap:6, marginTop:10, background:"#fff", border:`1px solid ${DESIGN.borderStrong}`, borderRadius:6, color:DESIGN.inkSoft, cursor:"pointer", fontSize:11, fontWeight:600, padding:"5px 10px", fontFamily:DESIGN.font, textAlign:"left" }}>
              <FileIcon style={{ fontSize:12, flexShrink:0 }}/> Cap. {EFW_CONFIG_CAPITULOS[selectedTable].capitulo} · {EFW_CONFIG_CAPITULOS[selectedTable].titulo}
            </button>
          )}

          {/* Análisis de impacto */}
          {(depSet.size>0 || impactSet.size>0 || impact2Set.size>0) && (
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:12, padding:"8px 10px", background:"#f8faff", border:"1px solid #dbeafe", borderRadius:8 }}>
              <span style={{ fontSize:10, color:"#888", width:"100%" }}>Análisis de impacto</span>
              {depSet.size>0    && <span style={{ fontSize:11, background:"#fffbeb", border:"1px solid #f59e0b", color:"#b45309", padding:"2px 10px", borderRadius:12, fontWeight:600 }}>⬆ {depSet.size} dependencia{depSet.size!==1?"s":""}</span>}
              {impactSet.size>0 && <span style={{ fontSize:11, background:"#fef2f2", border:"1px solid #ef4444", color:"#b91c1c", padding:"2px 10px", borderRadius:12, fontWeight:600 }}>⬇ {impactSet.size} tabla{impactSet.size!==1?"s":""} afectada{impactSet.size!==1?"s":""}</span>}
              {impact2Set.size>0 && <span style={{ fontSize:11, background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", padding:"2px 10px", borderRadius:12, fontWeight:600 }}>~ {impact2Set.size} impacto{impact2Set.size!==1?"s":""} indirecto{impact2Set.size!==1?"s":""}</span>}
              <span style={{ fontSize:10, color:"#aaa", width:"100%" }}>Leyenda: <b style={{color:"#f59e0b"}}>⬆ dep</b> · <b style={{color:"#ef4444"}}>⬇ impacto</b> · <b style={{color:"#fca5a5"}}>~ 2do nivel</b></span>
            </div>
          )}

          {TD[selectedTable]?.desc && <div style={{ fontSize:12, color:DESIGN.inkSoft, lineHeight:1.5, marginTop:10 }}>{TD[selectedTable].desc}</div>}
          {TD[selectedTable]?.conteo != null && <div style={{ fontSize:11, color:"#888", marginTop:4 }}>{TD[selectedTable].conteo.toLocaleString("es-CR")} {X?.unidad || "filas"}{X?.fecha ? ` · ${X.fecha}` : ""}</div>}
          <div style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.07em", textTransform:"uppercase", margin:"12px 0 6px" }}>Columnas</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
            <span style={{ fontSize:10, background:"#fff8dc", border:"1px solid #fcd34d", color:"#92400e", padding:"2px 8px", borderRadius:4, fontFamily:DESIGN.font, display:"inline-flex", alignItems:"center", gap:4 }}><KeyIcon style={{ fontSize:10 }}/> {TD[selectedTable]?.pk||"id"}</span>
            {(TD[selectedTable]?.cols||[]).map(c=>{
              const isFK=c.includes('→');
              const color=COL[selectedTable];
              return <span key={c} title={TD[selectedTable]?.tipos?.[c.split("→")[0]] || undefined} style={{ fontSize:10, background:isFK?color+"10":"#f5f5f5", border:`1px solid ${isFK?color+"44":"#e0e0e0"}`, color:isFK?color:"#555", padding:"2px 8px", borderRadius:4, fontFamily:DESIGN.font, display:"inline-flex", alignItems:"center", gap:4, wordBreak:"break-all" }}>{isFK?<LinkIcon style={{ fontSize:9 }}/>:null}{c}</span>;
            })}
          </div>

          {selRelated.length > 0 && (
            <div style={{ marginTop:12, borderTop:"1px solid #f0f0f0", paddingTop:10 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:6 }}>Relaciones FK</div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {selRelated.map((r,i)=>(
                  <div key={i} style={{ fontSize:11, display:"flex", alignItems:"baseline", gap:6, flexWrap:"wrap" }}>
                    <span style={{ fontFamily:DESIGN.font, color:COL[r.from]||"#888", fontWeight:600 }}>{r.from}</span>
                    <span style={{ color:"#bbb" }}>→</span>
                    <span style={{ fontFamily:DESIGN.font, color:COL[r.to]||"#888", fontWeight:600 }}>{r.to}</span>
                    {r.what && <span style={{ color:"#999", fontSize:10, width:"100%" }}>{r.what}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {TD[selectedTable]?.reglas && (
            <div style={{ marginTop:12, borderTop:"1px solid #f0f0f0", paddingTop:10 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:6 }}>Quién puede leer / escribir</div>
              <div style={{ fontSize:11.5, color:DESIGN.inkSoft, lineHeight:1.5 }}>{TD[selectedTable].reglas}</div>
            </div>
          )}
          {TD[selectedTable]?.usos?.length > 0 && (
            <div style={{ marginTop:12, borderTop:"1px solid #f0f0f0", paddingTop:10 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:6 }}>Módulos de AppOLO que la usan</div>
              <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                {TD[selectedTable].usos.map(u => (
                  <button key={u.id} onClick={()=>navigate({ tab:"ops", view:"appolo", sub:"modulos", modulo:u.id })} title="Abrir el módulo en Operación › AppOLO"
                    style={{ fontSize:10.5, fontWeight:700, color:"#089f8a", background:"#089f8a14", border:"1px solid #089f8a40", borderRadius:5, padding:"2px 7px", cursor:"pointer", fontFamily:DESIGN.font }}>
                    {u.nombre}{u.plataforma ? ` · ${u.plataforma}` : ""} ↗
                  </button>
                ))}
              </div>
            </div>
          )}

          {schema === "efw" && TABLA_PANTALLAS[selectedTable] && (
            <div style={{ marginTop:12, borderTop:"1px solid #f0f0f0", paddingTop:10 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:6 }}>Pantallas eFlow WMS</div>
              <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                {TABLA_PANTALLAS[selectedTable].map(id => (
                  <button key={id} onClick={()=>navigate({ tab:"ops", view:"wms", screen:id })} title="Ver la pantalla en el manual de eFlow WMS"
                    style={{ fontSize:10.5, fontWeight:700, color:"#0891b2", background:"#0891b214", border:"1px solid #0891b240", borderRadius:5, padding:"2px 7px", cursor:"pointer", fontFamily:DESIGN.font }}>
                    {WMS_INDEX[id].module} › {WMS_INDEX[id].option} ↗
                  </button>
                ))}
              </div>
            </div>
          )}

          {procesosQueUsan(schema, selectedTable).length > 0 && (
            <div style={{ marginTop:12, borderTop:"1px solid #f0f0f0", paddingTop:10 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#888", letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:6 }}>Usado en procesos</div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {procesosQueUsan(schema, selectedTable).map(({ p, t }) => (
                  <button key={p.codigo} onClick={()=>navigate({ tab:"olo-arch", codigo:p.codigo })} title="Abrir la ficha del proceso"
                    style={{ textAlign:"left", background:"#fff", border:`1px solid ${DESIGN.border}`, borderRadius:6, padding:"6px 8px", cursor:"pointer", fontFamily:DESIGN.font }}>
                    <div style={{ fontSize:11.5, fontWeight:700, color:DESIGN.ink }}>{p.codigo} · {p.nombre} ↗</div>
                    <div style={{ fontSize:10.5, color:"#888", marginTop:1 }}>{t.motivo}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      )}
      </div>
      {viewingGuia && (
        <FileViewerModal
          file={{ file_name: viewingGuia.fileName }}
          url={supabase.storage.from(viewingGuia.bucket).getPublicUrl(viewingGuia.path).data.publicUrl}
          onClose={()=>setViewingGuia(null)}
        />
      )}
    </div>
  );
}
