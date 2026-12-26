/* ============================================================
   Vacaciones en Jurerê · app
   Arquitectura por selección: carruseles de días y semanas
   que alimentan los marcos de Inicio, el Mapa y los Preparativos.
   ============================================================ */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = f => f.replace("/", "-");

const ESTADO = { dia: null, semana: null, actividad: null };

/* Días con control total: Nochebuena, Navidad y los dos cumpleaños */
const DIAS_CONTROL_TOTAL = ["24/12", "25/12", "02/01", "04/01"];
const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- persistencia de checklists ---------- */
function guardar(clave, valor) { try { localStorage.setItem("jurere:" + clave, valor ? "1" : "0"); } catch (e) {} }
function leido(clave) { try { return localStorage.getItem("jurere:" + clave) === "1"; } catch (e) { return false; } }
function listaChecks(items, claveBase) {
  return `<ul class="checks">${items.map((txt, i) => {
    const clave = `${claveBase}:${i}`;
    return `<li><label><input type="checkbox" data-clave="${clave}" ${leido(clave) ? "checked" : ""}><span>${esc(txt)}</span></label></li>`;
  }).join("")}</ul>`;
}

/* ---------- vistas ---------- */
function cambiarVista(v) {
  $$(".vista").forEach(s => s.classList.toggle("oculta", s.id !== "vista-" + v));
  $$(".nav-btn").forEach(b => {
    b.classList.toggle("activo", b.dataset.vista === v);
    b.setAttribute("aria-selected", b.dataset.vista === v ? "true" : "false");
  });
  if (location.hash !== "#" + v) history.pushState(null, "", "#" + v);
  if (motionOK) window.scrollTo({ top: 0, behavior: "smooth" });
  else window.scrollTo(0, 0);
  if (v === "mapa" && typeof window.refrescarMapa === "function") window.refrescarMapa();
}

/* ---------- carruseles ---------- */
function carruselDiasHTML() {
  return `<div class="carrusel" role="listbox" aria-label="Días de las vacaciones">${DIAS.map(d => `
    <button class="tarjeta-dia ${d.tipo}" data-dia="${d.f}" onclick="seleccionarDia('${d.f}')" role="option">
      <span class="cd-fecha">${d.f}</span>
      <span class="cd-dia">${d.d}</span>
      ${d.tag ? `<span class="cd-tag">${esc(d.tag)}</span>` : ""}
      <span class="cd-lugar" aria-hidden="true" title="${esc(LUGARES[d.lug].n)}">${iconoHTML(LUGARES[d.lug].cat)}</span>
    </button>`).join("")}</div>`;
}

function carruselSemanasHTML() {
  return `<div class="carrusel semanas" role="listbox" aria-label="Semanas">${SEMANAS.map(s => `
    <button class="tarjeta-semana" data-semana="${s.id}" role="option" aria-selected="false" onclick="seleccionarSemana(${s.id})">
      <span class="cs-num">Semana ${s.id}</span>
      <b>${esc(s.lema)}</b>
      <span class="cs-rango">${esc(s.rango)}</span>
      <span class="cs-hitos">${s.hitos.length} momentos clave</span>
    </button>`).join("")}</div>`;
}

/* ---------- grupos: semana larga encima de sus días ---------- */
function grupoSemanasHTML() {
  return `
    <div class="semanas-largas">${SEMANAS.map(sem => `
      <button class="semana-larga" data-semana="${sem.id}" role="option" aria-selected="false" onclick="seleccionarSemana(${sem.id})">
        <span class="sl-num">Semana ${sem.id}</span>
        <b>${esc(sem.lema)}</b>
        <span class="sl-rango">${esc(sem.rango)}</span>
        <span class="sl-hitos">${sem.hitos.length} momentos clave</span>
      </button>`).join("")}
    </div>
    <div class="dias-semana strip-unico" role="listbox" aria-label="Todos los días de las vacaciones">
      ${DIAS.map(d => `
        <button class="tarjeta-dia ${d.tipo}" data-dia="${d.f}" data-semana-dia="${d.s}" role="option" aria-selected="false" onclick="seleccionarDia('${d.f}')">
          <span class="cd-fecha">${d.f}</span>
          <span class="cd-dia">${d.d}</span>
          ${d.tag ? `<span class="cd-tag">${esc(d.tag)}</span>` : ""}
          <span class="cd-lugar" aria-hidden="true">${iconoHTML(LUGARES[d.lug].cat)}</span>
        </button>`).join("")}
    </div>`;
}

/* ---------- selección ---------- */
function seleccionarDia(f) {
  ESTADO.dia = ESTADO.dia === f ? null : f;
  ESTADO.semana = null;
  actualizar();
}
function seleccionarSemana(id) {
  ESTADO.semana = ESTADO.semana === id ? null : id;
  ESTADO.dia = null;
  actualizar();
}
function limpiarSeleccion() {
  ESTADO.dia = ESTADO.semana = ESTADO.actividad = null;
  actualizar();
}

/* ---------- hitos de salida (días simplificados) ---------- */
function bloqueHitosSalida(dia) {
  if (!dia.ruta) {
    return `<div class="bloque"><h4>🚗 Hitos de salida</h4>
      <p class="ayuda">Día cerca de casa, sin traslado largo: ${esc(LUGARES[dia.lug].n)}.</p></div>`;
  }
  const paradas = [dia.ruta[0].de, ...dia.ruta.map(t => t.a)];
  return `<div class="bloque">
    <h4>🚗 Hitos de salida</h4>
    <ol class="paradas">
      ${paradas.map((id, i) => `
        <li data-n="${i + 1}">
          <div class="tit">${esc(LUGARES[id].n)}</div>
          ${i < paradas.length - 1 ? `<div class="det">🚗 ${dia.ruta[i].km} km · ${dia.ruta[i].min} min — ${esc(dia.ruta[i].txt)}</div>` : `<div class="det">Regreso a casa</div>`}
        </li>`).join("")}
    </ol>
  </div>`;
}

/* ---------- marco de día ---------- */
function tarjetaDia(dia) {
  const lugar = LUGARES[dia.lug];
  return `
  <article class="dia ${dia.tipo}" id="dia-${slug(dia.f)}">
    <div class="riel">
      <h3 class="fecha">${dia.f}</h3>
      <div class="semana">${dia.d} · Semana ${dia.s}</div>
      ${dia.tag ? `<div class="etiqueta">${esc(dia.tag)}</div>` : ""}
    </div>
    <div class="cuerpo">
      <p class="resumen">${esc(dia.res)}</p>
      <div class="comidas">
        <div class="comida"><div class="lbl">🌅 Desayuno</div><div class="txt">${esc(dia.com.des)}</div></div>
        <div class="comida"><div class="lbl">🍽️ Almuerzo</div><div class="txt">${esc(dia.com.alm)}</div></div>
        <div class="comida"><div class="lbl">🌙 Cena</div><div class="txt">${esc(dia.com.cen)}</div></div>
      </div>
      <div class="actividad">📍 <span><b>${esc(lugar.n)}</b> — ${esc(lugar.nota)}</span></div>

      ${DIAS_CONTROL_TOTAL.includes(dia.f) ? `
      <div class="timeline">
        <h4>⏰ Orden del día <small>(horas sugeridas, ajustables)</small></h4>
        <ul class="tl-lista">
          ${dia.tl.map(([h, t, det]) => `
            <li><span class="tl-hora">${h}</span><span class="tl-txt">${esc(t)}${det ? `<small>${esc(det)}</small>` : ""}</span></li>`).join("")}
        </ul>
      </div>` : `
      <div class="bloque">
        <h4>📍 La actividad</h4>
        <p>${esc(LUGARES[dia.lug].n)} — ${esc(LUGARES[dia.lug].nota)}</p>
      </div>
      ${bloqueHitosSalida(dia)}`}

      <div class="bloque">
        <h4>👶 Con los niños</h4>
        <ul class="lista-simple">${dia.ninos.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
      </div>

      <div class="bloque">
        <h4>${DIAS_CONTROL_TOTAL.includes(dia.f) ? "🎒 Preparativos — la noche anterior" : "🎒 Antes de la actividad"}</h4>
        ${listaChecks(dia.prep, "prep-" + slug(dia.f))}
      </div>

      ${dia.nota ? `<p class="nota">📝 ${esc(dia.nota)}</p>` : ""}
      <button class="btn secundario no-imprimir" onclick="verEnMapa('${dia.f}')">🗺️ Ver este día en el mapa</button>
    </div>
  </article>`;
}

function verEnMapa(f) {
  ESTADO.dia = f; ESTADO.semana = null;
  actualizar();
  cambiarVista("mapa");
}

/* ---------- marco de semana ---------- */
function frameSemana(sem) {
  const dias = DIAS.filter(d => d.s === sem.id);
  return `
  <div class="semana">
    <div class="cab">
      <div class="num">Semana ${sem.id} · ${esc(sem.rango)}</div>
      <h3>${esc(sem.lema)}</h3>
    </div>
    <div class="cuerpo">
      <p>${esc(sem.resumen)}</p>
      <div class="hitos">${sem.hitos.map(h => `<span class="hito">${esc(h)}</span>`).join("")}</div>

      <div class="bloque">
        <h4>📅 Los días que comprende — toca uno para abrirlo</h4>
        <div class="chips-dias">
          ${dias.map(d => `<button class="mini-dia ${d.tipo}" onclick="seleccionarDia('${d.f}')">
            <b>${d.f}</b><span>${d.tag || d.d}</span></button>`).join("")}
        </div>
      </div>

      <div class="bloque">
        <h4>🎒 Resumen de preparativos de la semana</h4>
        ${listaChecks(sem.prepSem, "prepsem-" + sem.id)}
      </div>

      <button class="btn no-imprimir" onclick="imprimirSemana(${sem.id})">🖨️ Imprimir la semana ${sem.id}</button>
      <button class="btn secundario no-imprimir" onclick="verSemanaEnMapa(${sem.id})">🗺️ Ver esta semana en el mapa</button>
    </div>
  </div>`;
}
function verSemanaEnMapa(id) {
  ESTADO.semana = id; ESTADO.dia = null;
  actualizar();
  cambiarVista("mapa");
}

/* ---------- marcos según selección ---------- */
function renderFrameInicio() {
  const cont = $("#frame-cronograma");
  if (ESTADO.dia) {
    cont.innerHTML = `<h2 class="sub-titulo">Contenido del ${ESTADO.dia}</h2>` +
      tarjetaDia(DIAS.find(d => d.f === ESTADO.dia));
  } else if (ESTADO.semana) {
    cont.innerHTML = frameSemana(SEMANAS.find(s => s.id === ESTADO.semana));
  } else {
    cont.innerHTML = `
      <div class="vacio">
        <b>👆 Elige un día o una semana en los carruseles</b>
        <p>Aquí aparecerá el contenido: menús, orden del día con horas, actividades para los niños y preparativos.</p>
      </div>`;
  }
}

function renderFramePrep() {
  const cont = $("#frame-prep");
  if (ESTADO.dia) {
    const d = DIAS.find(x => x.f === ESTADO.dia);
    cont.innerHTML = `
      <h2 class="sub-titulo">Preparativos del ${d.f}${d.tag ? ` · ${esc(d.tag)}` : ""}</h2>
      <div class="panel">
        <h3>La noche anterior (${d.d})</h3>
        ${listaChecks(d.prep, "prep-" + slug(d.f))}
        <p class="nota">📝 ${esc(d.nota)}</p>
      </div>`;
  } else if (ESTADO.semana) {
    const sem = SEMANAS.find(s => s.id === ESTADO.semana);
    const dias = DIAS.filter(d => d.s === sem.id);
    cont.innerHTML = `
      <h2 class="sub-titulo">Preparativos de la semana ${sem.id} · ${esc(sem.rango)}</h2>
      <div class="panel">
        <h3>📋 Resumen semanal</h3>
        ${listaChecks(sem.prepSem, "prepsem-" + sem.id)}
      </div>
      ${dias.map(d => `
        <div class="panel">
          <h3>${d.f} · ${d.d}${d.tag ? ` — ${esc(d.tag)}` : ""}</h3>
          ${listaChecks(d.prep, "prep-" + slug(d.f))}
        </div>`).join("")}`;
  } else {
    cont.innerHTML = SEMANAS.map(sem => `
      <div class="panel">
        <h3>Semana ${sem.id} · ${esc(sem.rango)}</h3>
        ${listaChecks(sem.prepSem, "prepsem-" + sem.id)}
      </div>`).join("");
  }
}

/* ---------- panel de actividad (cómo llegar + comprar/reservar) ---------- */
function seleccionarActividad(id) {
  ESTADO.actividad = id;
  renderPanelActividad();
  if (typeof window.actualizarMapa === "function") window.actualizarMapa();
  $("#panel-actividad").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderPanelActividad() {
  const cont = $("#panel-actividad");
  if (!ESTADO.actividad) {
    cont.innerHTML = "";
    return;
  }
  const it = actividadesDelMapa().find(a => a.id === ESTADO.actividad);
  if (!it) { cont.innerHTML = ""; return; }
  const l = it.lugar;
  const reserva = RESERVAS[it.id];
  const km = distanciaBase(l, it.id);
  const min = duracionBase(it.id);
  cont.innerHTML = `
    <div class="panel actividad-detalle">
      <div class="ad-cab">
        <div class="act-icono" style="background:${CATS[l.cat].color}">${iconoHTML(l.cat)}</div>
        <div>
          <h3>${esc(l.n)}</h3>
          <p class="ayuda">${esc(l.dir)}</p>
        </div>
        <button class="cerrar" aria-label="Cerrar el detalle de la actividad" onclick="seleccionarActividad(null)">✕</button>
      </div>
      <p>${esc(l.nota)}</p>
      <p>${it.marcada
        ? `<span class="estado marcada">✓ En el cronograma: ${it.dias.join(" · ") || "base"}</span>`
        : `<span class="estado disponible">○ Disponible en la zona${it.opcion ? ` · opción ${it.opcion}` : ""} — sin marcar en el cronograma</span>`}</p>
      <p class="ayuda">🚗 ${km < 1 ? (km * 1000).toFixed(0) + " m" : km.toFixed(1).replace(".", ",") + " km"}${min ? ` · ${tiempoTexto(min)} en coche` : " (línea recta)"} desde casa</p>
      <div class="acciones">
        <a class="btn" href="${urlComoLlegar(l)}" target="_blank" rel="noopener">🚗 Cómo llegar</a>
        <a class="btn secundario" href="${urlEnGoogleMaps(l)}" target="_blank" rel="noopener">📍 Ver en Google Maps</a>
        ${reserva ? `<a class="btn reservar" href="${reserva.url}" target="_blank" rel="noopener">🎫 ${esc(reserva.texto)}</a>` : ""}
      </div>
      ${reserva ? `<p class="nota">🎫 ${esc(reserva.nota)}</p>` : ""}
    </div>`;
}

/* ---------- comidas: calendario semanal + compras ---------- */
function renderComidas() {
  const contCal = $("#calendario-comidas");
  const contCom = $("#compras-semana");
  if (!contCal || !contCom) return;
  const sem = ESTADO.semana || 1;
  const dias = DIAS.filter(d => d.s === sem);
  const semana = SEMANAS.find(s => s.id === sem);
  $("#titulo-calendario").textContent = `Calendario semanal · Semana ${sem} (${semana.rango})`;
  $("#titulo-compras").textContent = `Lista de compras · Semana ${sem}`;

  const filas = [
    ["Desayuno", d => d.com.des],
    ["Almuerzo", d => d.com.alm],
    ["Cena", d => d.com.cen]
  ];
  contCal.innerHTML = `
    <table class="cal-semana">
      <thead><tr><th class="fija">Comida</th>${dias.map(d => `
        <th class="${d.tipo}"><span class="cal-fecha">${d.f}</span><span class="cal-dia">${d.d}</span>
        ${d.tag ? `<span class="cal-tag">${esc(d.tag)}</span>` : ""}</th>`).join("")}</tr></thead>
      <tbody>
        ${filas.map(([nombre, get]) => `
          <tr><th class="fija">${nombre}</th>${dias.map(d => `<td class="${d.tipo}">${esc(get(d))}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>
    <p class="ayuda">En el móvil, desliza la tabla hacia los lados para ver todos los días.</p>`;

  const bloques = COMPRAS.filter(b => b.semanas.includes(sem));
  contCom.innerHTML = `<div class="compras-bloques">${bloques.map(b => `
    <div class="compra-bloque">
      <h4>${esc(b.titulo)} <small>${esc(b.fecha)} · ${esc(b.cubre)}</small></h4>
      ${listaChecks(b.items, "compra-" + b.id)}
    </div>`).join("")}</div>`;
}

/* ---------- paquete ---------- */
function renderPaquete() {
  const tabla = $("#tabla-paquete");
  if (!tabla) return;
  tabla.innerHTML = `<tbody>${PAQUETE.detalles.map(([k, v]) =>
    `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody>`;
  $("#regla-oro").innerHTML = `<h3>🔑 Regla de oro</h3><p>${esc(PAQUETE.regla)}</p>`;
  const alo = $("#alojamiento-paquete");
  if (alo) alo.innerHTML = tarjetaAlojamiento();
}

/* ---------- huéspedes ---------- */
function valorHuesped(id, campo) {
  try { return localStorage.getItem("jurere:huesped:" + id + ":" + campo) || ""; } catch (e) { return ""; }
}

function campoHuesped(id, campo, etiqueta) {
  const clave = `huesped:${id}:${campo}`;
  return `<label class="campo"><span>${etiqueta}</span>
    <input type="text" data-huesped="${clave}" value="${esc(valorHuesped(id, campo))}"
      placeholder="por completar" autocomplete="off"></label>`;
}

function renderHuespedes() {
  const cont = $("#lista-huespedes");
  if (!cont) return;
  cont.innerHTML = HUESPEDES.map(h => `
    <article class="huesped-card">
      <h3>${esc(h.rol)}</h3>
      <div class="campos">
        ${CAMPOS_HUESPED.map(([campo, etiqueta]) => campoHuesped(h.id, campo, etiqueta)).join("")}
      </div>
    </article>`).join("");
}

function imprimirHuespedes() {
  const filas = HUESPEDES.map(h => {
    const v = campo => valorHuesped(h.id, campo) || "—";
    return `<tr><td>${esc(h.rol)}</td>${CAMPOS_HUESPED.map(([c]) => `<td>${esc(v(c))}</td>`).join("")}</tr>`;
  }).join("");
  const cont = $("#impresion");
  cont.innerHTML = `
    <h2>Huéspedes · Vacaciones en Jurerê (24/12/2026 → 07/01/2027)</h2>
    <p>Datos para la compra de tickets y reservas.</p>
    <table class="tabla-huespedes">
      <thead><tr><th>Huésped</th>${CAMPOS_HUESPED.map(([, e]) => `<th>${e}</th>`).join("")}</tr></thead>
      <tbody>${filas}</tbody>
    </table>`;
  cont.classList.add("imprimiendo");
  window.addEventListener("afterprint", () => cont.classList.remove("imprimiendo"), { once: true });
  window.print();
}

/* ---------- alojamiento ---------- */
function tarjetaAlojamiento() {
  const a = ALOJAMIENTO;
  return `<article class="contacto alojamiento">
    <div class="contacto-cab"><b>🏠 ${esc(a.nombre)}</b><span class="tipo">Base de la estadía · Jurerê Internacional</span></div>
    <p class="dir">📍 <b>Dirección:</b> ${esc(a.direccion)}</p>
    <p class="dir">📞 <b>Teléfonos:</b> ${a.telefonos.length ? a.telefonos.map(t => `${esc(t.label)}: <a href="tel:${t.tel}">${esc(t.txt)}</a> <a class="wa" href="https://wa.me/${t.tel.replace("+", "")}" target="_blank" rel="noopener">WhatsApp</a>`).join(" · ") : "Pendiente de confirmar"}</p>
    <p>${esc(a.nota)}</p>
    <div class="acciones">
      <a class="btn mini" href="${urlComoLlegarDireccion(a.direccion)}" target="_blank" rel="noopener">🚗 Cómo llegar (Google Maps)</a>
      <a class="btn mini secundario" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.direccion)}" target="_blank" rel="noopener">📍 Ver en el mapa</a>
    </div>
  </article>`;
}

/* ---------- contactos de emergencia ---------- */
function tarjetaContacto(c) {
  return `<article class="contacto">
    <div class="contacto-cab"><b>${esc(c.nombre)}</b><span class="tipo">${esc(c.tipo)}</span></div>
    ${c.dir ? `<p class="dir">📍 ${esc(c.dir)}</p>` : ""}
    <p>${esc(c.nota)}</p>
    <div class="acciones">
      ${c.tel ? `<a class="btn mini" href="tel:${c.tel}">📞 Llamar ${esc(c.telTxt)}</a>` : ""}
      ${c.dir ? `<a class="btn mini secundario" href="${urlComoLlegarDireccion(c.dir)}" target="_blank" rel="noopener">🚗 Cómo llegar</a>` : ""}
      ${c.maps ? `<a class="btn mini secundario" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.maps)}" target="_blank" rel="noopener">📍 Buscar en el mapa</a>` : ""}
    </div>
  </article>`;
}

function renderEmergencia() {
  const n = $("#em-numeros");
  if (!n) return;
  n.innerHTML = EMERGENCIA.numeros.map(x => `
    <a class="dial-card" href="tel:${x.n}">
      <span class="dial-num">${x.n}</span>
      <b>${esc(x.nombre)}</b>
      <span class="dial-desc">${esc(x.desc)}</span>
    </a>`).join("");
  $("#em-exterior").innerHTML = `<ul class="lista-simple">
    ${EMERGENCIA.exterior.map(x => `<li><b>${esc(x.titulo)}</b><br>${esc(x.txt)}</li>`).join("")}
  </ul>`;
  $("#em-salud").innerHTML = EMERGENCIA.salud.map(tarjetaContacto).join("");
  $("#em-policia").innerHTML = EMERGENCIA.policia.map(tarjetaContacto).join("");
  $("#em-utiles").innerHTML = EMERGENCIA.utiles.map(tarjetaContacto).join("");
}

/* ---------- insights ---------- */
function renderInsights() {
  const acts = actividadesDelMapa();
  const marcadas = acts.filter(a => a.marcada).length;
  const km = DIAS.filter(d => d.ruta).reduce((a, d) => a + d.ruta.reduce((x, t) => x + t.km, 0), 0);
  const tareas = DIAS.reduce((a, d) => a + d.prep.length, 0);
  const items = [
    ["15", "días de vacaciones"],
    ["2", "semanas"],
    [`${marcadas} / ${acts.length - marcadas}`, "actividades marcadas / disponibles"],
    ["9", "recorridos guiados"],
    [`${Math.round(km)} km`, "de coche en las salidas"],
    ["6", "sesiones de cocina"],
    ["2", "cumpleaños (Aurora y Luciano)"],
    [tareas, "preparativos con casilla"],
    ["1", "reserva pendiente: barco pirata"]
  ];
  $("#insights").innerHTML = items.map(([n, t]) => `<div class="dato"><b>${n}</b><span>${t}</span></div>`).join("");
}

/* ---------- reservas y avisos ---------- */
function renderReservas() {
  const items = [
    { id: "trapiche", cuando: "05/01 · barco pirata Full" },
    { id: "campeche", cuando: "Opcional · requiere reserva online" },
    { id: "bc-jurasica", cuando: "26/12 · Balneário Camboriú" },
    { id: "bc-aquario", cuando: "26/12 · Balneário Camboriú" },
    { id: "bc-espacial", cuando: "26/12 · Balneário Camboriú" },
    { id: "beto-carrero", cuando: "Opcional · Penha (~2 h)" }
  ];
  $("#cont-reservas").innerHTML = `<div class="avisos">${items.map(({ id, cuando }) => {
    const r = RESERVAS[id], l = LUGARES[id] || actividadesDelMapa().find(a => a.id === id).lugar;
    return `<article class="aviso">
      <b>${esc(l.n)}</b>
      <p>${esc(cuando)}</p>
      <p>${esc(r.nota)}</p>
      <div class="acciones">
        <a class="btn reservar" href="${r.url}" target="_blank" rel="noopener">🎫 ${esc(r.texto)}</a>
        <a class="btn secundario" href="${urlComoLlegar(l)}" target="_blank" rel="noopener">🚗 Cómo llegar</a>
      </div>
    </article>`;
  }).join("")}</div>`;

  $("#cont-avisos").innerHTML = `<div class="avisos">
    ${AVISOS.map(([t, p]) => `<article class="aviso"><b>${esc(t)}</b><p>${esc(p)}</p></article>`).join("")}
  </div>`;
}

/* ---------- imprimir la lista de compras ---------- */
function imprimirCompras() {
  const sem = ESTADO.semana || 1;
  const semana = SEMANAS.find(s => s.id === sem);
  const bloques = COMPRAS.filter(b => b.semanas.includes(sem));
  const cont = $("#impresion");
  cont.innerHTML = `
    <h2>Lista de compras · Semana ${sem} (${esc(semana.rango)})</h2>
    <p>Vacaciones en Jurerê · 24/12/2026 → 07/01/2027 · 5 adultos + 4 niños</p>
    ${bloques.map(b => `
      <div class="bloque-compra-print">
        <h3>${esc(b.titulo)} · ${esc(b.fecha)} (${esc(b.cubre)})</h3>
        <ul class="lista-print">${b.items.map(it => `<li>☐ ${esc(it)}</li>`).join("")}</ul>
      </div>`).join("")}`;
  cont.classList.add("imprimiendo");
  window.addEventListener("afterprint", () => cont.classList.remove("imprimiendo"), { once: true });
  window.print();
}

/* ---------- impresión ---------- */
function imprimirSemana(id) {
  const sem = SEMANAS.find(s => s.id === id);
  const dias = DIAS.filter(d => d.s === id);
  const cont = $("#impresion");
  cont.innerHTML = `
    <h2>${esc(VIAJE.titulo)} · ${esc(sem.titulo)} (${esc(sem.rango)})</h2>
    <p>${esc(sem.resumen)}</p>
    <div class="hitos">${sem.hitos.map(h => `<span class="hito">${esc(h)}</span>`).join("")}</div>
    <h3>Preparativos de la semana</h3>
    ${listaChecks(sem.prepSem, "imp-prepsem-" + sem.id)}
    ${dias.map(tarjetaDia).join("")}`;
  cont.classList.add("imprimiendo");
  window.addEventListener("afterprint", () => cont.classList.remove("imprimiendo"), { once: true });
  window.print();
}

/* ---------- actualización global ---------- */
function renderPanelRuta() {
  const cont = $("#panel-ruta");
  if (!cont) return;
  if (!ESTADO.dia) { cont.innerHTML = ""; return; }
  const d = DIAS.find(x => x.f === ESTADO.dia);
  if (!d.ruta) {
    cont.innerHTML = `<div class="panel">
      <h3>📍 ${esc(LUGARES[d.lug].n)}</h3>
      <p class="ayuda">Día cerca de casa: no hace falta recorrido en coche.</p>
      <a class="btn" href="${urlComoLlegar(LUGARES[d.lug])}" target="_blank" rel="noopener">🚗 Cómo llegar</a>
    </div>`;
    return;
  }
  const paradas = [d.ruta[0].de, ...d.ruta.map(t => t.a)];
  const km = d.ruta.reduce((a, t) => a + t.km, 0);
  const min = d.ruta.reduce((a, t) => a + t.min, 0);
  cont.innerHTML = `
    <div class="panel">
      <h3>🧭 Recorrido demarcado · ${d.f}</h3>
      <p class="ayuda">${km} km · ${Math.floor(min / 60)} h ${min % 60} min de conducción</p>
      <ol class="paradas">
        ${paradas.map((id, i) => `
          <li data-n="${i + 1}">
            <div class="tit">${esc(LUGARES[id].n)}</div>
            <div class="det">📍 ${esc(LUGARES[id].dir)}</div>
            <div class="acciones">
              <a class="btn mini" href="${urlComoLlegar(LUGARES[id])}" target="_blank" rel="noopener">🚗 Cómo llegar</a>
              ${RESERVAS[id] ? `<a class="btn mini reservar" href="${RESERVAS[id].url}" target="_blank" rel="noopener">🎫 Reservar</a>` : ""}
            </div>
          </li>
          ${i < paradas.length - 1 ? `<li style="list-style:none"><div class="tramo">🚗 <b>${d.ruta[i].km} km</b> · ${d.ruta[i].min} min — ${esc(d.ruta[i].txt)}</div></li>` : ""}`).join("")}
      </ol>
    </div>`;
}

function actualizar() {
  $$("[data-dia]").forEach(b => {
    b.classList.toggle("activo", b.dataset.dia === ESTADO.dia);
    b.setAttribute("aria-selected", b.dataset.dia === ESTADO.dia ? "true" : "false");
    const sem = +b.dataset.semanaDia;
    b.classList.toggle("de-semana", ESTADO.semana !== null && ESTADO.semana === sem);
    b.classList.toggle("atenuado", ESTADO.semana !== null && ESTADO.semana !== sem);
  });
  $$("[data-semana]").forEach(b => {
    b.classList.toggle("activo", +b.dataset.semana === ESTADO.semana);
    b.setAttribute("aria-selected", +b.dataset.semana === ESTADO.semana ? "true" : "false");
  });
  renderFrameInicio();
  renderFramePrep();
  renderComidas();
  renderPanelActividad();
  renderPanelRuta();
  if (typeof window.actualizarMapa === "function") window.actualizarMapa();
}

/* ---------- arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  ["cronograma", "mapa", "comidas", "prep"].forEach(v => {
    const g = document.getElementById("grupo-" + v);
    if (g) g.innerHTML = grupoSemanasHTML();
  });
  renderInsights();
  renderReservas();
  renderEmergencia();
  renderHuespedes();
  renderPaquete();
  const alo = document.getElementById("alojamiento-inicio");
  if (alo) alo.innerHTML = tarjetaAlojamiento();
  const aloEm = document.getElementById("alojamiento-emergencia");
  if (aloEm) aloEm.innerHTML = tarjetaAlojamiento();
  document.querySelectorAll(".ar-icono").forEach(s => { s.outerHTML = iconoUI(s.dataset.icono); });
  actualizar();
  if (typeof window.initMapas === "function") window.initMapas();
  else window.dibujarEsquemas();

  document.addEventListener("change", ev => {
    const cb = ev.target.closest("input[data-clave]");
    if (cb) guardar(cb.dataset.clave, cb.checked);
  });
  document.addEventListener("input", ev => {
    const campo = ev.target.closest("input[data-huesped]");
    if (campo) guardar(campo.dataset.huesped, campo.value.trim() !== "");
    if (campo) { try { localStorage.setItem("jurere:" + campo.dataset.huesped, campo.value); } catch (e) {} }
  });

  /* deep linking: #mapa, #preparativos, #avisos */
  const inicial = location.hash.replace("#", "");
  if (["paquete", "cronograma", "comidas", "huespedes", "emergencia", "mapa", "preparativos", "avisos"].includes(inicial)) cambiarVista(inicial);
  window.addEventListener("hashchange", () => {
    const v = location.hash.replace("#", "");
    if (["inicio", "paquete", "cronograma", "comidas", "huespedes", "emergencia", "mapa", "preparativos", "avisos"].includes(v)) cambiarVista(v);
  });

  /* teclado en los carruseles: flechas, Inicio y Fin */
  document.addEventListener("keydown", ev => {
    const card = ev.target.closest(".tarjeta-dia, .tarjeta-semana");
    if (!card) return;
    const hermanos = [...card.parentElement.children];
    const i = hermanos.indexOf(card);
    let destino = null;
    if (ev.key === "ArrowRight") destino = hermanos[i + 1];
    if (ev.key === "ArrowLeft") destino = hermanos[i - 1];
    if (ev.key === "Home") destino = hermanos[0];
    if (ev.key === "End") destino = hermanos[hermanos.length - 1];
    if (destino) { ev.preventDefault(); destino.focus(); }
  });
});
