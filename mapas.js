/* ============================================================
   Vacaciones en Jurerê · mapa reactivo
   - Se actualiza según el carrusel: día, semana o vista completa
   - Online: Leaflet · Offline: esquema SVG con los mismos datos
   ============================================================ */

let FILTRO = "todas";
let mapaGeneralRef = null;
const marcadores = [];
let capasRuta = [];

/* Diez escalas enteras: la 8 abarca de Beto Carrero a Praia do Rosa
   incluso en el mapa móvil; la 17 permite leer los nombres de las calles. */
const ZOOM_NIVELES = Object.freeze(Array.from({ length: 10 }, (_, i) => i + 8));
const ZOOM_MIN = ZOOM_NIVELES[0];
const ZOOM_MAX = ZOOM_NIVELES[ZOOM_NIVELES.length - 1];
const POSICIONES_ICONOS = new Map();

/* Proyecciones Web Mercator precalculadas por nivel. Son coordenadas de mundo,
   no posiciones de pantalla: siguen siendo válidas al desplazar o redimensionar. */
function precalcularPosicionesIconos(m) {
  POSICIONES_ICONOS.clear();
  const items = actividadesDelMapa();
  ZOOM_NIVELES.forEach(zoom => {
    const porLugar = new Map();
    items.forEach(item => porLugar.set(item.id, m.project(item.lugar.c, zoom)));
    POSICIONES_ICONOS.set(zoom, porLugar);
  });
}

function recolocarIconos(m) {
  if (!m || typeof L === "undefined") return;
  const zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Math.round(m.getZoom())));
  const porLugar = POSICIONES_ICONOS.get(zoom);
  if (!porLugar) return;
  marcadores.forEach(mk => {
    if (!m.hasLayer(mk)) return;
    const mundo = porLugar.get(mk._item.id);
    if (!mundo || !mk.getElement()) return;
    /* Reutilizamos la proyección precalculada, pero el posicionamiento final
       lo hace Leaflet para incluir correctamente pan, resize y anclajes. */
    mk.setLatLng(m.unproject(mundo, zoom));
  });
}

/* ---------- qué se ve según la selección ---------- */
function seleccionActual() {
  if (ESTADO.dia) {
    const d = DIAS.find(x => x.f === ESTADO.dia);
    const ids = new Set(["casa", d.lug]);
    (d.ruta || []).forEach(t => { ids.add(t.de); ids.add(t.a); });
    return { ids, rutas: d.ruta ? [d] : [] };
  }
  if (ESTADO.semana) {
    const dias = DIAS.filter(d => d.s === ESTADO.semana);
    const ids = new Set(["casa"]);
    dias.forEach(d => {
      ids.add(d.lug);
      (d.ruta || []).forEach(t => { ids.add(t.de); ids.add(t.a); });
    });
    return { ids, rutas: dias.filter(d => d.ruta) };
  }
  return { ids: null, rutas: [] };
}

function visible(item, sel) {
  if (sel.ids) return sel.ids.has(item.id);
  if (FILTRO === "todas") return true;
  return FILTRO === "marcadas" ? item.marcada : !item.marcada;
}

function pinHTML(item) {
  const color = CATS[item.lugar.cat].color;
  const icono = iconoHTML(item.lugar.cat);
  const dia = item.dias[0] && item.id !== "casa" ? item.dias[0] : null;
  if (item.marcada) {
    return `<div class="pin-marcada" aria-hidden="true" style="background:${color}">${icono}</div>
      ${dia ? `<div class="pin-fecha">${dia}</div>` : ""}`;
  }
  return `<div class="pin-disponible" aria-hidden="true" style="border-color:${color};color:${color}">${icono}</div>`;
}

/* ---------- Leaflet ---------- */
window.initMapas = function () {
  if (typeof L === "undefined") { window.dibujarEsquemas(); return; }

  const el = document.getElementById("mapa-general");
  const m = L.map(el, {
    minZoom: ZOOM_MIN,
    maxZoom: ZOOM_MAX,
    zoomSnap: 1,
    zoomDelta: 1,
    zoomAnimation: false,
    markerZoomAnimation: false,
    fadeAnimation: false
  }).setView([-27.45, -48.47], ZOOM_MIN);
  mapaGeneralRef = m;
  m.on("zoomend resize", () => recolocarIconos(m));

  /* Fondo local de reserva (se genera una sola vez, no pide internet) */
  const usarFondoLocal = () => {
    if (window.MAPA_OFFLINE && window.MAPA_OFFLINE.imagen) {
      L.imageOverlay(window.MAPA_OFFLINE.imagen, window.MAPA_OFFLINE.bounds).addTo(m);
      if (window.MAPA_OFFLINE.centro) m.setView(window.MAPA_OFFLINE.centro, 10);
    }
  };

  /* Estrategia híbrida: servicios de mapas online cuando hay conexión,
     y datos locales (fondo vectorial) solo si no la hay o fallan. */
  if (navigator.onLine === false) {
    usarFondoLocal();
  } else {
    const tiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      minZoom: ZOOM_MIN, maxZoom: ZOOM_MAX, attribution: "© OpenStreetMap"
    });
    let erroresTiles = 0;
    tiles.on("tileerror", () => {
      erroresTiles++;
      if (erroresTiles >= 3) {
        if (m.hasLayer(tiles)) m.removeLayer(tiles);
        usarFondoLocal();
      }
    });
    tiles.addTo(m);
  }

  actividadesDelMapa().forEach(item => {
    const mk = L.marker(item.lugar.c, {
      keyboard: true, title: item.lugar.n,
      icon: L.divIcon({ className: "", html: pinHTML(item), iconSize: [34, 44], iconAnchor: [17, 22] })
    });
    mk._item = item;
    mk.on("click", () => window.seleccionarActividad(item.id));
    mk.bindTooltip(item.lugar.n, { direction: "top", offset: [0, -14] });
    marcadores.push(mk);
  });

  precalcularPosicionesIconos(m);
  crearBloqueoMapa(m, el);
  window.actualizarMapa();
  recolocarIconos(m);
};

/* Bloqueo del mapa: hay que hacer clic para activarlo (evita que el scroll haga zoom) */
function crearBloqueoMapa(m, el) {
  const overlay = document.createElement("div");
  overlay.className = "mapa-bloqueo";
  overlay.innerHTML = `<span>🗺️ Haz clic para activar el mapa<small>así la página sigue bajando al hacer scroll</small></span>`;
  el.appendChild(overlay);

  const btn = document.createElement("button");
  btn.className = "mapa-bloquear-btn";
  btn.textContent = "🔒 Bloquear mapa";
  btn.style.display = "none";
  el.appendChild(btn);

  function bloquear() {
    m.scrollWheelZoom.disable(); m.dragging.disable(); m.touchZoom.disable();
    m.doubleClickZoom.disable(); m.boxZoom.disable(); m.keyboard.disable();
    if (m.tap) m.tap.disable();
    overlay.style.display = "flex";
    btn.style.display = "none";
  }
  function desbloquear() {
    m.scrollWheelZoom.enable(); m.dragging.enable(); m.touchZoom.enable();
    m.doubleClickZoom.enable(); m.boxZoom.enable(); m.keyboard.enable();
    if (m.tap) m.tap.enable();
    overlay.style.display = "none";
    btn.style.display = "block";
  }
  overlay.addEventListener("click", desbloquear);
  btn.addEventListener("click", bloquear);
  bloquear();
}

/* ---------- Ruta real por carretera (OSRM, gratis y sin clave) ----------
   La línea recta se dibuja al instante como referencia y se sustituye
   por la geometría real de las carreteras cuando responde OSRM.
   Si no hay conexión o el servicio falla, queda la línea esquemática. */
const OSRM_BASE = "https://router.project-osrm.org/route/v1/driving/";
let osrmSeq = 0;

function limpiarInfoRuta() {
  const el = document.getElementById("mapa-general");
  const info = el && el.querySelector(".osrm-info");
  if (info) info.remove();
}

function mostrarInfoRuta(texto) {
  const el = document.getElementById("mapa-general");
  if (!el) return;
  el.style.position = "relative";
  let info = el.querySelector(".osrm-info");
  if (!info) {
    info = document.createElement("div");
    info.className = "osrm-info";
    info.style.cssText = "position:absolute;left:10px;bottom:10px;z-index:1000;" +
      "background:rgba(255,255,255,.94);border:1px solid #d7e2dd;border-radius:6px;" +
      "padding:5px 10px;font:600 12px system-ui,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.12)";
    el.appendChild(info);
  }
  info.textContent = texto;
}

/* Botón para salir del destino seleccionado y volver a la vista por defecto */
function mostrarBotonReset(el) {
  el.style.position = "relative";
  if (el.querySelector(".osrm-reset")) return;
  const b = document.createElement("button");
  b.className = "osrm-reset";
  b.type = "button";
  b.textContent = "✕ Volver a todos los destinos";
  b.style.cssText = "position:absolute;right:10px;bottom:10px;z-index:1000;" +
    "background:#ffffff;border:1px solid #d7e2dd;border-radius:6px;padding:6px 10px;" +
    "font:600 12px system-ui,sans-serif;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.12)";
  b.addEventListener("click", () => {
    if (typeof limpiarSeleccion === "function") limpiarSeleccion();
  });
  el.appendChild(b);
}
function ocultarBotonReset(el) {
  const b = el.querySelector(".osrm-reset");
  if (b) b.remove();
}

function textoRuta(lugar, r) {
  const km = (r.distance / 1000).toFixed(1).replace(".", ",");
  const min = Math.round(r.duration / 60);
  const tiempo = min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
  return `🚗 ${lugar}: ${km} km · ${tiempo} en coche`;
}

async function dibujarRutaOSRM(m, destino, coords, color, lineaProvisional, ref) {
  const seq = osrmSeq;

  /* Datos locales de reserva: geometrías reales precalculadas con OSRM */
  const pre = ref && window.MAPA_OFFLINE && (ref.dia
    ? (window.MAPA_OFFLINE.rutasDia || {})[ref.dia]
    : (window.MAPA_OFFLINE.rutasDestino || {})[ref.id]);

  const usarDatosLocales = () => {
    if (!pre || !pre.geo) return false;
    if (m.hasLayer(lineaProvisional)) m.removeLayer(lineaProvisional);
    const capa = L.geoJSON(pre.geo, {
      style: { color, weight: 4.5, opacity: .95, lineJoin: "round" }
    }).addTo(m);
    const txt = `🚗 ${destino}: ${String(pre.km).replace(".", ",")} km · ${tiempoTexto(pre.min)} en coche`;
    capa.bindTooltip(txt, { sticky: true });
    capasRuta.push(capa);
    mostrarInfoRuta(txt);
    return true;
  };

  // Sin conexión: solo se pueden usar los datos locales
  if (navigator.onLine === false) {
    if (!usarDatosLocales()) mostrarInfoRuta("📍 Ruta esquemática · sin conexión");
    return;
  }

  const puntos = coords.map(c => `${c[1]},${c[0]}`).join(";");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(`${OSRM_BASE}${puntos}?overview=full&geometries=geojson&steps=false`,
      { signal: ctrl.signal });
    if (!res.ok) throw new Error("OSRM HTTP " + res.status);
    const data = await res.json();
    if (seq !== osrmSeq) return; // la vista cambió mientras tanto
    const ruta = data.routes && data.routes[0];
    if (!ruta) throw new Error("sin ruta");

    if (m.hasLayer(lineaProvisional)) m.removeLayer(lineaProvisional);
    const capa = L.geoJSON(ruta.geometry, {
      style: { color, weight: 4.5, opacity: .95, lineJoin: "round" }
    }).addTo(m);
    const txt = textoRuta(destino, ruta);
    capa.bindTooltip(txt, { sticky: true });
    capasRuta.push(capa);
    mostrarInfoRuta(txt);
  } catch (e) {
    if (seq !== osrmSeq) return;
    // Si el servicio de rutas falla, se usan las geometrías locales precalculadas
    if (!usarDatosLocales()) {
      mostrarInfoRuta("📍 Ruta esquemática · sin conexión con el servicio de rutas");
    }
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- actualizar marcadores + rutas ---------- */
window.actualizarMapa = function () {
  const sel = seleccionActual();
  const items = actividadesDelMapa().filter(it => visible(it, sel));
  const coords = items.map(it => it.lugar.c);

  if (typeof L !== "undefined" && mapaGeneralRef) {
    const m = mapaGeneralRef;
    marcadores.forEach(mk => {
      const activo = visible(mk._item, sel);
      if (activo && !m.hasLayer(mk)) mk.addTo(m);
      if (!activo && m.hasLayer(mk)) m.removeLayer(mk);
    });

    osrmSeq++;
    capasRuta.forEach(c => m.removeLayer(c));
    capasRuta = [];
    limpiarInfoRuta();

    /* Un destino seleccionado → ruta desde el único origen (casa) */
    const actSel = (typeof ESTADO !== "undefined" && ESTADO.actividad) ? ESTADO.actividad : null;
    const itemSel = actSel ? actividadesDelMapa().find(a => a.id === actSel) : null;

    if (itemSel) {
      const rutaCoords = [LUGARES.casa.c, itemSel.lugar.c];
      const color = CATS[itemSel.lugar.cat].color;
      const linea = L.polyline(rutaCoords, {
        color, weight: 4, opacity: .55, dashArray: "1 9", lineCap: "round"
      }).addTo(m);
      capasRuta.push(linea);
      dibujarRutaOSRM(m, itemSel.lugar.n, rutaCoords, color, linea, { id: actSel });
      mostrarBotonReset(m.getContainer());
      m.fitBounds(rutaCoords, { padding: [55, 55], maxZoom: 13 });
    } else {
      ocultarBotonReset(m.getContainer());
      sel.rutas.forEach(dia => {
        const paradas = [dia.ruta[0].de, ...dia.ruta.map(t => t.a)];
        const coords = paradas.map(id => LUGARES[id].c);
        const color = CATS[LUGARES[dia.lug].cat].color;
        const linea = L.polyline(coords, {
          color, weight: 4, opacity: .55,
          dashArray: "1 9", lineCap: "round"
        }).addTo(m);
        capasRuta.push(linea);
        dibujarRutaOSRM(m, LUGARES[dia.lug].n, coords, color, linea, { dia: dia.f });
        paradas.forEach((id, i) => {
          const badge = L.marker(LUGARES[id].c, {
            icon: L.divIcon({
              className: "",
              html: `<div style="width:22px;height:22px;border-radius:50%;background:#C2410C;color:#fff;
                display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;
                border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)">${i + 1}</div>`,
              iconSize: [22, 22], iconAnchor: [11, 26]
            })
          }).addTo(m);
          capasRuta.push(badge);
        });
      });

      if (coords.length) m.fitBounds(coords, { padding: [45, 45], maxZoom: 13 });
    }
  } else {
    window.dibujarEsquemas();
  }

  renderListaActividades(items);
};

/* ---------- refresco al mostrar la vista ---------- */
window.refrescarMapa = function () {
  if (mapaGeneralRef) mapaGeneralRef.invalidateSize();
  window.actualizarMapa();
};

/* ---------- filtros ---------- */
window.filtrarActividades = function (f) {
  FILTRO = f;
  document.querySelectorAll(".filtros .chip[data-filtro]").forEach(b =>
    b.classList.toggle("activo", b.dataset.filtro === f));
  ESTADO.dia = ESTADO.semana = null;
  window.actualizarMapa();
};

/* ---------- lista bajo el mapa ---------- */
function renderListaActividades(items) {
  const cont = document.getElementById("lista-actividades");
  if (!cont) return;
  const ordenadas = [...items].sort((a, b) => (b.marcada ? 1 : 0) - (a.marcada ? 1 : 0));
  cont.innerHTML = `<h3 class="sub-titulo" style="font-size:1.1rem">${items.length} actividades en esta vista <small>(toca una para ver cómo llegar y reservas)</small></h3>` +
    ordenadas.map(it => `
    <button class="act-item ${it.marcada ? "es-marcada" : ""}" onclick="seleccionarActividad('${it.id}')">
      <div class="act-icono" aria-hidden="true" style="background:${it.marcada ? CATS[it.lugar.cat].color : "#fff"};border:2px ${it.marcada ? "solid" : "dashed"} ${CATS[it.lugar.cat].color}">
        ${iconoHTML(it.lugar.cat)}
      </div>
      <div class="act-texto">
        <b>${it.lugar.n}</b>
        <small>${it.lugar.dir} — ${it.lugar.nota}</small>
      </div>
      ${it.marcada
        ? `<span class="estado marcada">✓ ${it.dias.join(" · ") || "base"}</span>`
        : `<span class="estado disponible">○ disponible${it.opcion ? ` · opción ${it.opcion}` : ""}</span>`}
    </button>`).join("");
}

/* ---------- Esquema SVG (offline) ---------- */
window.dibujarEsquemas = function () {
  const sel = seleccionActual();
  const items = actividadesDelMapa().filter(it => visible(it, sel));
  const todos = actividadesDelMapa();
  const lats = todos.map(a => a.lugar.c[0]), lngs = todos.map(a => a.lugar.c[1]);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const W = 900, H = 560, PAD = 60;
  const x = lng => PAD + (lng - minLng) / (maxLng - minLng || 1) * (W - 2 * PAD);
  const y = lat => PAD + (maxLat - lat) / (maxLat - minLat || 1) * (H - 2 * PAD);

  /* Destino seleccionado: también en modo esquema (offline) dibujamos
     la ruta desde casa y ofrecemos el botón para volver a la vista general. */
  const actSel = (typeof ESTADO !== "undefined" && ESTADO.actividad) ? ESTADO.actividad : null;
  const itemSel = actSel ? todos.find(a => a.id === actSel) : null;

  const rutas = itemSel ? "" : sel.rutas.map(dia => {
    const paradas = [dia.ruta[0].de, ...dia.ruta.map(t => t.a)];
    const linea = paradas.map((id, i) =>
      (i ? "L" : "M") + x(LUGARES[id].c[1]).toFixed(0) + " " + y(LUGARES[id].c[0]).toFixed(0)).join(" ");
    return `<path d="${linea}" fill="none" stroke="${CATS[LUGARES[dia.lug].cat].color}" stroke-width="5"
      stroke-dasharray="2 12" stroke-linecap="round" opacity=".9"/>`;
  }).join("");

  const rutaDestino = itemSel ? (() => {
    const a = LUGARES.casa.c, b = itemSel.lugar.c;
    const color = CATS[itemSel.lugar.cat].color;
    return `<path d="M ${x(a[1]).toFixed(0)} ${y(a[0]).toFixed(0)} L ${x(b[1]).toFixed(0)} ${y(b[0]).toFixed(0)}"
      fill="none" stroke="${color}" stroke-width="5" stroke-dasharray="2 12"
      stroke-linecap="round" opacity=".95"/>`;
  })() : "";

  const pins = items.map(it => {
    const l = it.lugar;
    const cx = x(l.c[1]), cy = y(l.c[0]);
    const color = CATS[l.cat].color;
    const dia = it.dias[0] && it.id !== "casa" ? it.dias[0] : null;
    return `
      <g onclick="seleccionarActividad('${it.id}')" tabindex="0" role="button" aria-label="${l.n}: ver cómo llegar y reservas" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();seleccionarActividad('${it.id}')}" style="cursor:pointer">
        <title>${l.n} — toca para ver cómo llegar</title>
        ${it.marcada
          ? `<circle cx="${cx}" cy="${cy}" r="17" fill="${color}" stroke="#fff" stroke-width="3"/>`
          : `<circle cx="${cx}" cy="${cy}" r="17" fill="#fff" stroke="${color}" stroke-width="3" stroke-dasharray="4 3"/>`}
        ${iconoEnSVG(l.cat, cx, cy)}
        ${dia ? `<rect x="${cx - 24}" y="${cy + 20}" width="48" height="18" rx="9" fill="#FBBF24"/>
                 <text x="${cx}" y="${cy + 33}" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">${dia}</text>` : ""}
        <rect x="${cx - 78}" y="${cy + 42}" width="156" height="22" rx="6" fill="#fff" opacity=".92"/>
        <text x="${cx}" y="${cy + 57}" text-anchor="middle" fill="#0F172A" font-size="12.5"
              font-family="system-ui,sans-serif">${l.n.length > 26 ? l.n.slice(0, 25) + "…" : l.n}</text>
      </g>`;
  }).join("");

  const cont = document.getElementById("mapa-general");
  if (cont) {
    cont.style.height = "auto";
    cont.innerHTML = `<svg class="esquema" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de actividades">
      <rect width="${W}" height="${H}" fill="#F0F9FF"/>
      <path d="M ${W * .12} ${H * .05} C ${W * .3} ${H * .35}, ${W * .2} ${H * .65}, ${W * .38} ${H * .95}"
            fill="none" stroke="#BAE6FD" stroke-width="26" stroke-linecap="round" opacity=".7"/>
      <text x="${W * .06}" y="${H * .5}" fill="#7BAFD0" font-family="Georgia,serif" font-size="20"
            transform="rotate(-72 ${W * .06} ${H * .5})">Océano Atlántico</text>
      ${rutaDestino}${rutas}${pins}
    </svg>`;
  }

  if (cont && itemSel) {
    mostrarBotonReset(cont);
    const d = (typeof DISTANCIAS_CASA !== "undefined") ? DISTANCIAS_CASA[itemSel.id] : null;
    if (d) {
      mostrarInfoRuta(`🚗 ${itemSel.lugar.n}: ${String(d.km).replace(".", ",")} km · ${tiempoTexto(d.min)} en coche`);
    } else {
      mostrarInfoRuta(`📍 ${itemSel.lugar.n} · ruta esquemática desde casa`);
    }
  } else if (cont) {
    ocultarBotonReset(cont);
    limpiarInfoRuta();
  }
};
