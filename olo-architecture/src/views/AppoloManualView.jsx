// ═══════════════════════════════════════════════════════════════════════════
// VISTA · Manual de uso de AppOLO móvil (9.3.3 · bodega CLIRO) — dentro de la
// Operación › AppOLO. El contenido sale del manual de capacitación (13/11/2026) y
// de la presentación Manuales_AppOLO_CLIRO.pptx: un menú igual al inicio de la
// app y, por módulo, su manual con pantallas reales (nombres tapados).
// Las capturas viven en el bucket PRIVADO appolo-manual y se firman al mostrar.
// ═══════════════════════════════════════════════════════════════════════════
import { useEffect, useMemo, useRef } from "react";
import MANUAL from "../data/appolo_manual.json";
import CSS from "../data/appolo_manual.css?raw";
import { firmar, privImg, useSrc } from "../lib/imgPrivada.js";
import { DESIGN } from "../data/constants.js";

export const APPOLO_MANUAL = MANUAL;
export const ACCENT_APPOLO = "#089f8a";
const GRUPOS = ["Proceso de punta a punta", "Tus áreas de trabajo", "Servicios y herramientas", "Administración del sistema", "Para Aplicaciones OLO"];
// El simulador de casetilla y el mapa del patio son interactivos: viven en el manual original
const ARTIFACT = "https://claude.ai/artifact/BbgSupV97TcUvAesafY9Y4";

function Portada({ archivo, alt }) {
  const src = useSrc(archivo ? privImg("appolo-manual", archivo) : null);
  return <div style={{ height:120, background:"#f3f5f4", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", borderBottom:`1px solid ${DESIGN.border}` }}>
    {src ? <img src={src} alt={alt} style={{ maxHeight:"100%", maxWidth:"100%", objectFit:"cover" }}/> : <span style={{ fontSize:11, color:DESIGN.mutedSoft }}>…</span>}
  </div>;
}

function Menu({ onAbrir }) {
  return <div>
    <p style={{ fontSize:13, color:DESIGN.inkSoft, margin:"0 0 14px", lineHeight:1.55, maxWidth:900 }}>
      El mismo menú del inicio de la app móvil. Cada módulo abre su manual con las pantallas reales (nombres tapados).
      Fuente: {MANUAL.meta.fuente}.
    </p>
    {GRUPOS.map(g => {
      const ms = MANUAL.modulos.filter(m => m.grupo === g);
      if (!ms.length) return null;
      return <div key={g} style={{ marginBottom:20 }}>
        <div style={{ fontSize:11, fontWeight:700, color:DESIGN.muted, letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:8 }}>{g}</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:10 }}>
          {ms.map(m => <button key={m.id} onClick={() => onAbrir(m.id)} style={{ textAlign:"left", padding:0, background:"#fff", border:`1px solid ${m.id === "hallazgos" ? "#fecaca" : DESIGN.border}`, borderRadius:10, overflow:"hidden", cursor:"pointer", fontFamily:DESIGN.font, display:"flex", flexDirection:"column" }}>
            {m.portada && <Portada archivo={m.portada} alt={m.titulo}/>}
            <div style={{ padding:"10px 12px", display:"grid", gap:6 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ minWidth:28, height:28, borderRadius:7, background: m.id === "hallazgos" ? "#c8412f" : ACCENT_APPOLO, color:"#fff", fontSize:11, fontWeight:800, display:"inline-flex", alignItems:"center", justifyContent:"center", padding:"0 5px" }}>{m.icono}</span>
                <b style={{ fontSize:13.5, color:DESIGN.ink }}>{m.titulo}</b>
                {m.anterior && <span style={{ fontSize:10, color:"#92400e", background:"#fef3c7", borderRadius:5, padding:"1px 6px", marginLeft:"auto" }}>Anterior</span>}
              </div>
              {m.puntos.length > 0 && <ul style={{ margin:0, paddingLeft:16, fontSize:12, color:DESIGN.inkSoft, lineHeight:1.45 }}>{m.puntos.map((p, i) => <li key={i}>{p}</li>)}</ul>}
              {m.aviso && <div style={{ fontSize:11.5, color:"#7a4f00", background:"#fffbeb", border:"1px solid #fde68a", borderRadius:6, padding:"4px 8px" }}>⚠ {m.aviso}</div>}
            </div>
          </button>)}
        </div>
      </div>;
    })}
  </div>;
}

// HTML del manual (propio, extraído del manual de capacitación) con sus capturas privadas
function Contenido({ modulo, onAbrir }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const imgs = [...el.querySelectorAll("img[data-priv]")];
    let vivo = true;
    firmar(imgs.map(i => privImg("appolo-manual", i.dataset.priv))).then(m => {
      if (!vivo) return;
      imgs.forEach(i => { const u = m[privImg("appolo-manual", i.dataset.priv)]; if (u) i.src = u; });
    });
    // enlaces internos del manual (#/otro-modulo) abren ese módulo aquí
    const click = e => { const a = e.target.closest?.("a[href^='#/']"); if (!a) return; e.preventDefault(); onAbrir(a.getAttribute("href").slice(2)); };
    el.addEventListener("click", click);
    el.scrollIntoView?.({ block:"start" });
    return () => { vivo = false; el.removeEventListener("click", click); };
  }, [modulo, onAbrir]);
  return <div ref={ref} className="apm" style={{ borderRadius:12, border:`1px solid ${DESIGN.border}` }} dangerouslySetInnerHTML={{ __html: modulo.html }}/>;
}

export function AppoloManualView({ moduloId, setModuloId }) {
  const modulo = useMemo(() => MANUAL.modulos.find(m => m.id === moduloId) || null, [moduloId]);
  return <div>
    <style>{CSS}</style>
    <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap", marginBottom:12 }}>
      {modulo && <button onClick={() => setModuloId(null)} style={{ fontSize:12, fontWeight:700, border:`1px solid ${DESIGN.borderStrong}`, background:"#fff", borderRadius:7, padding:"5px 11px", cursor:"pointer", fontFamily:DESIGN.font, color:DESIGN.inkSoft }}>← Menú</button>}
      <b style={{ fontSize:14, color:DESIGN.ink }}>{modulo ? modulo.titulo : `Manual de uso · ${MANUAL.meta.app} ${MANUAL.meta.version} · ${MANUAL.meta.bodega}`}</b>
      <span style={{ fontSize:11.5, color:DESIGN.muted }}>{modulo ? modulo.grupo : `recorrido del ${MANUAL.meta.fecha} · ${MANUAL.modulos.length} manuales`}</span>
      {(modulo?.id === "despacho-ruta" || modulo?.id === "registro-salida") && <a href={ARTIFACT} target="_blank" rel="noreferrer" style={{ fontSize:11.5, marginLeft:"auto", color:ACCENT_APPOLO, fontWeight:700 }}>Mapa del patio y simulador interactivos ↗</a>}
    </div>
    {modulo?.nota && <div style={{ fontSize:12.5, color:DESIGN.inkSoft, background:DESIGN.sunken, border:`1px solid ${DESIGN.border}`, borderLeft:`3px solid ${ACCENT_APPOLO}`, borderRadius:8, padding:"8px 12px", marginBottom:12 }}>{modulo.nota}</div>}
    {modulo ? <Contenido modulo={modulo} onAbrir={setModuloId}/> : <Menu onAbrir={setModuloId}/>}
  </div>;
}
