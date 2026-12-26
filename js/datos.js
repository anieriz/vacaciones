/* ============================================================
   Vacaciones en Jurerê · 24/12/2026 → 07/01/2027
   Única fuente de verdad del sitio. Editar aquí y regenerar.
   ============================================================ */

const VIAJE = {
  titulo: "Vacaciones en Jurerê",
  rango: "24/12/2026 → 07/01/2027",
  base: "Jurerê, Florianópolis",
  comitiva: "5 adultos + 4 niños (2, 3 y 6 años + bebé de 10 meses)",
  transporte: "Coche propio",
  regla: "Solo se cocina en las sesiones (23, 25 tarde, 28, 30 y 04). El resto: sacar, calentar y servir."
};

/* ---------- Lugares (categorías: casa, playa, parque, excursion, comida, evento) ---------- */
const LUGARES = {
  casa:          { n: "Casa en Jurerê",              c: [-27.44, -48.50], cat: "casa",      dir: "Jurerê Internacional, Florianópolis", nota: "Base de la estadía. Piscina, freezer y playa a 5 min." },
  jurere:        { n: "Playa Jurerê Internacional",              c: [-27.4349, -48.4982], cat: "playa",     dir: "Av. das Rendeiras, Jurerê", nota: "Beach clubs: P12, Café de la Musique, Folia, Ammo." },
  "jurere-open": { n: "Jurerê Open",                             c: [-27.4258, -48.4404], cat: "comida",    dir: "Jurerê Internacional", nota: "Helados, música, parques. Plan B cuando llueve." },
  "parque-pericles": { n: "Parque Péricles de Freitas Druck",    c: [-27.4271, -48.4397], cat: "parque",    dir: "Jurerê Internacional", nota: "150.000 m², pasarelas de madera, lagos y aves. Entrada gratis." },
  amoraeville:   { n: "Bosque Amoraeville",                      c: [-27.4241, -48.4436], cat: "parque",    dir: "Ac. Público 237, Jurerê Internacional", nota: "Parque linear: lagos, picnic, parque infantil y ciclovia." },
  canasvieiras:  { n: "Playa de Canasvieiras",                    c: [-27.4268, -48.4548], cat: "playa",     dir: "Canasvieiras", nota: "Playa familiar con paseo marítimo." },
  trapiche:      { n: "Trapiche de Canasvieiras · Barco pirata", c: [-27.4256, -48.4502], cat: "excursion", dir: "Rua Antenor Borges 761, Canasvieiras", nota: "Check-in 1 h antes. Cooler permitido sin vidro." },
  "ponta-canas": { n: "Ponta das Canas",                          c: [-27.4029, -48.4319], cat: "playa",     dir: "Ponta das Canas", nota: "Agua tranquila, ideal con los más pequeños." },
  daniela:       { n: "Playa de la Daniela",                      c: [-27.4489, -48.5331], cat: "playa",     dir: "Praia da Daniela", nota: "Agua muy tranquila, perfecta con el bebé." },
  fortaleza:     { n: "Fortaleza São José da Ponta Grossa",       c: [-27.4315, -48.5179], cat: "excursion", dir: "Praia do Forte", nota: "1.er domingo: visita guiada gratis con el Guia Manezinho. Entrada R$20 (menores de 5 gratis)." },
  "praia-forte": { n: "Praia do Forte",                           c: [-27.4351, -48.5199], cat: "playa",     dir: "Praia do Forte", nota: "Playa tranquila al pie de la fortaleza." },
  gravata:       { n: "Trilha do Gravatá",                        c: [-27.6134, -48.4336], cat: "parque",    dir: "Trilha do Gravatá", nota: "Caminata corta: agua, calzado y protector." },
  lagoa:         { n: "Lagoa da Concepción · dunas",             c: [-27.6345, -48.4587], cat: "parque",    dir: "Lagoa da Conceição", nota: "Dunas y sandboard con niños. Llevar agua y protector." },
  mercado:       { n: "Mercado Público de Florianópolis",        c: [-27.5947, -48.5486], cat: "comida",    dir: "Praça General Osório, Centro", nota: "Domingos solo abren los restaurantes." },
  puente:        { n: "Ponte Hercílio Luz",                       c: [-27.5938, -48.5654], cat: "excursion", dir: "Centro, Florianópolis", nota: "Peatonal de viernes 22 h a lunes 6 h." },
  "bc-jurasica": { n: "Parque Aventura Jurásica",                 c: [-26.9748, -48.6377], cat: "excursion", dir: "Balneário Camboriú", nota: "Más de 100 dinosaurios a tamaño real. El mayor parque de dinosaurios de Brasil." },
  "bc-aquario":  { n: "Oceanic Aquarium",                         c: [-26.9763, -48.6387], cat: "excursion", dir: "Balneário Camboriú", nota: "Acuario con shows y túnel de peces." },
  "bc-espacial": { n: "Space Adventure · museo espacial",         c: [-26.9771, -48.6379], cat: "excursion", dir: "Balneário Camboriú", nota: "Museo espacial tipo NASA, ideal en días de lluvia." },
  sapiens:       { n: "Passeio Sapiens · Bread Pide (árabe)",     c: [-27.4746, -48.4925], cat: "comida",    dir: "Av. Luiz Boiteux Piazza 1302, Cachoeira do Bom Jesus", nota: "Comida árabe en el paseo Sapiens." },
  campeche:      { n: "Ilha do Campeche (opcional)",              c: [-27.6979, -48.4647], cat: "playa",     dir: "Ilha do Campeche", nota: "Reserva online obligatoria: cupo de 800 personas/día, sin cambios ni devoluciones." }
};

const CATS = {
  casa:      { nombre: "Casa",       color: "#0C4A6E", paths: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>' },
  playa:     { nombre: "Playas",     color: "#0EA5E9", paths: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9Z"/><path d="M12 12v7"/><path d="M8 21h8"/>' },
  parque:    { nombre: "Parques",    color: "#059669", paths: '<path d="M12 22v-6"/><path d="M12 2 5 12h4l-3 5h12l-3-5h4Z"/>' },
  excursion: { nombre: "Excursiones", color: "#C2410C", paths: '<path d="M4 21V8l4-4 4 4 4-4 4 4v13"/><path d="M2 21h20"/><path d="M10 21v-5h4v5"/>' },
  comida:    { nombre: "Comida",     color: "#B45309", paths: '<path d="M6 3v7a2 2 0 0 0 4 0V3"/><path d="M8 3v18"/><path d="M17 3c-1.5 3-1.5 6 0 8v10"/>' },
  evento:    { nombre: "Eventos",    color: "#7C3AED", paths: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>' }
};

/* Iconos SVG (sin emojis en la interfaz) */
function iconoHTML(cat) {
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CATS[cat].paths}</svg>`;
}
function iconoEnSVG(cat, cx, cy) {
  return `<g transform="translate(${cx - 8},${cy - 8}) scale(0.67)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CATS[cat].paths}</g>`;
}

/* ---------- Días ---------- */
const DIAS = [
  {
    f: "24/12", d: "Jueves", tag: "Nochebuena", tipo: "fest", s: 1,
    res: "Mañana tranquila en casa y tarde de playa. Cena de Nochebuena en familia.",
    com: { des: "Tortilla de plátano", alm: "Ligero (la comida grande es la cena)", cen: "Cerdo marinado con papas al romero, ensalada de rosca navidad (rúcula, fresa, mango y jamón serrano) y postres" },
    lug: "jurere",
    nota: "Postres: torta de chocolate y vainilla sin azúcar con cobertura de queso crema, gelatina roja con topper, pavlova, fresas con crema y tiramisú. Bebidas: agua con gas con hielo, té de jamaica y té navideño.",
    tl: [
      ["08:00", "Despertar sin apuro", "Día tranquilo: hoy la fiesta es por la noche"],
      ["08:30", "Desayuno", "Tortilla de plátano"],
      ["09:30", "Piscina en casa", "Mañana libre mientras se organizan los últimos detalles"],
      ["11:30", "Montar postres y rosca navidad", "Pernil en heladera. Decorar con los peques"],
      ["13:00", "Almuerzo ligero", ""],
      ["14:00", "Siesta de los peques", ""],
      ["16:30", "Merienda", "Snacks: galleta de arroz, yogurt, fruta"],
      ["17:00", "Playa Jurerê Internacional", "Última luz de la tarde · beach clubs"],
      ["19:30", "Preparar la mesa de Nochebuena", "Juntos: servir entradas y postres"],
      ["20:30", "🎄 Cena de Nochebuena", "Cerdo marinado + papas al romero + rosca navidad"],
      ["22:00", "Momento familiar: leer el mensaje de Nochebuena", "En voz alta, dar gracias y sacar la foto de la familia 📸"],
      ["22:30", "Postres y brindis", "Tarta de chocolate y vainilla, gelatina roja con topper"],
      ["23:30", "Niños a dormir", "Mañana hay regalos 🎁"]
    ],
    ninos: [
      "Piscina en casa por la mañana",
      "Ayudar a decorar los postres de Nochebuena",
      "Playa: cubos, palas y chapuzones",
      "Leer juntos el mensaje familiar 🎄"
    ],
    prep: [
      "Sacar el pernil de la heladera para templar",
      "Montar los postres y la rosca navidad",
      "Poner la mesa y las velas",
      "Papel bonito para el mensaje familiar",
      "Cargar la cámara / el móvil para la foto de la familia",
      "Trajes de baño y toallas para la playa de la tarde"
    ]
  },
  {
    f: "25/12", d: "Viernes", tag: "Navidad", tipo: "fest", s: 1,
    res: "Regalos por la mañana, parque al lado de casa y sesión de cocina por la tarde.",
    com: { des: "Arepa con recalentado", alm: "Recalentado de Nochebuena", cen: "Ensalada de pollo con manzana (pollo, zanahoria, papa, yogurt y manzana)" },
    lug: "parque-pericles",
    nota: "Sesión de la tarde: sopa de osobuco, pasticho y escondidinho para congelar.",
    tl: [
      ["08:00", "Despertar", "¡Feliz Navidad! Abrir los regalos 🎁"],
      ["09:00", "Desayuno de Navidad", "Arepa con recalentado de Nochebuena"],
      ["10:30", "Parque Péricles de Freitas Druck", "Pasarelas de madera, lagos y aves · a 5 min de casa"],
      ["13:00", "Almuerzo", "Recalentado de Nochebuena"],
      ["14:00", "Siesta de los peques", ""],
      ["16:00", "🔥 Sesión de cocina (tarde)", "Sopa de osobuco · pasticho · escondidinho → congelar"],
      ["17:30", "Preparar la ensalada del 25", "Pollo, zanahoria, papa, yogurt y manzana"],
      ["20:00", "Cena", "Ensalada de pollo con manzana"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Abrir los regalos de Papá Noel 🎁",
      "Parque Péricles: pasarelas, lagos y aves",
      "Carreras en el césped",
      "Ayudar a pelar papas para la ensalada"
    ],
    prep: [
      "Dejar los regalos a la vista",
      "Sacar las sobras de Nochebuena de la heladera",
      "Tener listos los ingredientes de la sesión: osobuco, placas de pasticho, carne molida",
      "Bolsas y fuentes para congelar las porciones"
    ]
  },
  {
    f: "26/12", d: "Sábado", tag: "Excursión", tipo: "viaje", s: 1,
    res: "Día completo fuera: Balneário Camboriú con museo espacial, acuario y parque de dinosaurios.",
    com: { des: "Arepa con carne mechada y pollo", alm: "Fuera de casa", cen: "Fuera de casa" },
    lug: "bc-jurasica",
    nota: "Día completo fuera · comida fuera ✅ · sábado: más gente y tráfico. Plan B por lluvia: el museo espacial es indoor.",
    ruta: [
      { de: "casa", a: "bc-jurasica", km: 65, min: 70, txt: "Por la SC-401 y la BR-101 hacia el sur" },
      { de: "bc-jurasica", a: "bc-aquario", km: 1.2, min: 5, txt: "En el centro de Balneário, se puede aparcar una vez" },
      { de: "bc-aquario", a: "bc-espacial", km: 0.5, min: 4, txt: "Caminando por el centro" },
      { de: "bc-espacial", a: "casa", km: 65, min: 75, txt: "Vuelta; salir antes de las 17 h para esquivar el tráfico" }
    ],
    tl: [
      ["07:30", "Despertar temprano", "Hoy es día de excursión larga"],
      ["08:00", "Desayuno", "Arepa con carne mechada y pollo"],
      ["08:45", "Preparar el coche", "Cooler con agua, fruta y snacks · pañales y muda"],
      ["09:00", "🚗 Salida a Balneário Camboriú", "≈ 65 km · 1 h 10 min"],
      ["10:15", "🦖 Parque Aventura Jurásica", "1.er parada: más de 100 dinosaurios a tamaño real"],
      ["12:30", "🍽️ Almuerzo fuera", "En el centro de Balneário"],
      ["13:45", "🐠 Oceanic Aquarium", "2.ª parada: peces, shows y túnel submarino"],
      ["15:30", "🚀 Space Adventure (museo espacial)", "3.er parada: cohetes y simuladores"],
      ["17:00", "🚗 Vuelta a casa", "≈ 1 h 15 min"],
      ["18:30", "Llegada y ducha", ""],
      ["19:30", "Cena tranquila en casa", "Recalentado o sándwiches con lo que haya"],
      ["21:30", "Niños a dormir", "Hoy duermen bien rendidos 😴"]
    ],
    ninos: [
      "🦖 Parque Aventura Jurásica: dinosaurios y tirolesa",
      "🐠 Oceanic Aquarium: peces y shows",
      "🚀 Space Adventure: cohetes y simuladores",
      "Juegos de coche para el camino (ida y vuelta)"
    ],
    prep: [
      "Cooler con agua, fruta, snacks y pañales",
      "Muda completa para los peques + toallas",
      "Protector solar y gorras",
      "Cargar el coche la noche anterior",
      "Comprar/comer temprano: hoy no se cocina"
    ]
  },
  {
    f: "27/12", d: "Domingo", tag: "Centro", tipo: "viaje", s: 1,
    res: "Día de ciudad: Mercado Público y caminata por la Ponte Hercílio Luz.",
    com: { des: "Arepa, yuca con huevo", alm: "Sopa de osobuco con auyama, yuca y ñame", cen: "Sopa de osobuco (sobras)" },
    lug: "mercado",
    nota: "El puente se cruza a pie el fin de semana. Los domingos solo abren los restaurantes del Mercado y el centro está tranquilo.",
    ruta: [
      { de: "casa", a: "mercado", km: 26, min: 40, txt: "Por la SC-401 y la José Carlos Daux hacia el Centro" },
      { de: "mercado", a: "puente", km: 0.8, min: 10, txt: "Caminando por el centro, junto al mar" },
      { de: "puente", a: "casa", km: 26, min: 45, txt: "Vuelta por la misma ruta" }
    ],
    tl: [
      ["08:00", "Despertar", ""],
      ["08:30", "Desayuno", "Arepa, yuca con huevo"],
      ["09:30", "🚗 Salida al Centro", "≈ 26 km · 40 min"],
      ["10:30", "🍲 Mercado Público", "Recorrer los puestos y comer algo"],
      ["12:30", "Almuerzo", "Sopa de osobuco con auyama, yuca y ñame (de la sesión del 25)"],
      ["14:00", "🌉 Ponte Hercílio Luz a pie", "El puente es peatonal el fin de semana"],
      ["15:30", "🚗 Vuelta a casa", ""],
      ["16:30", "Merienda y descanso", ""],
      ["18:00", "Piscina en casa", ""],
      ["20:00", "Cena", "Sopa de osobuco (sobras)"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Mercado Público: mirar los puestos y las frutas",
      "Caminar por el puente (¡el suelo se ve el mar!)",
      "Helado en el centro",
      "Piscina al volver a casa"
    ],
    prep: [
      "Sacar la sopa de osobuco del freezer (descongelar en la heladera)",
      "Dinero en efectivo / Pix para el Mercado",
      "Carrito/canguro si el bebé se cansa de caminar",
      "Agua y snacks para el camino"
    ]
  },
  {
    f: "28/12", d: "Lunes", tag: "Scooter", tipo: "", s: 1,
    res: "Mañana en el Bosque Amoraeville y salida en scooter con Andreina. Sesión de cocina por la noche.",
    com: { des: "Tapioca con huevo", alm: "Hallaca", cen: "Hallaca con ensalada" },
    lug: "amoraeville",
    nota: "🛴 Salida en scooter con Andreina. Sesión de cocina por la noche: sopa de pollo, escondidinho de pollo, enrollados y tequeños.",
    ruta: [
      { de: "casa", a: "amoraeville", km: 1, min: 5, txt: "En Jurerê Internacional, a un paso de casa" }
    ],
    tl: [
      ["08:00", "Despertar", ""],
      ["08:30", "Desayuno", "Tapioca con huevo"],
      ["09:30", "🌳 Bosque Amoraeville", "Lagos, picnic, parque infantil y ciclovia"],
      ["11:30", "🛴 Salida en scooter con Andreina", "Recorrido por Jurerê"],
      ["13:00", "Almuerzo", "Hallacas (hervir desde congeladas: 25-30 min)"],
      ["14:00", "Siesta de los peques", ""],
      ["16:30", "Merienda y piscina", ""],
      ["18:00", "🔥 Sesión de cocina (noche)", "Sopa de pollo · escondidinho de pollo · enrollados · tequeños"],
      ["20:00", "Cena", "Hallaca con ensalada"],
      ["21:30", "Niños a dormir", ""],
      ["22:00", "Terminar de congelar la sesión", "Bolsas y etiquetas con fecha"]
    ],
    ninos: [
      "Bosque Amoraeville: parque infantil y lagos",
      "Paseo en scooter 🛴",
      "Picnic en el parque",
      "Ayudar a poner las hallacas en la olla"
    ],
    prep: [
      "Sacar las hallacas del freezer por la noche",
      "Tener listos los ingredientes de la sesión: pollo, carne molida, placas y masa para tequeños",
      "Confirmar la hora con Andreina (scooter)",
      "Protector y gorras para el parque"
    ]
  },
  {
    f: "29/12", d: "Martes", tag: "Norte", tipo: "", s: 1,
    res: "Playas del norte: Canasvieiras y Ponta das Canas, con helado en Jurerê Open.",
    com: { des: "Tortilla de vegetales con arepas", alm: "Pasticho", cen: "Sobras de pasticho" },
    lug: "canasvieiras",
    nota: "Día de playas tranquilas cerca de casa.",
    ruta: [
      { de: "casa", a: "canasvieiras", km: 3, min: 8, txt: "Por la SC-401" },
      { de: "canasvieiras", a: "ponta-canas", km: 2.5, min: 8, txt: "Seguir hacia el norte por el paseo" },
      { de: "ponta-canas", a: "jurere-open", km: 4, min: 10, txt: "Vuelta hacia Jurerê para la merienda" }
    ],
    tl: [
      ["08:00", "Despertar", ""],
      ["08:30", "Desayuno", "Tortilla de vegetales con arepas"],
      ["09:30", "🚗 Playa de Canasvieiras", "≈ 3 km · olas suaves y paseo marítimo"],
      ["11:30", "Caminar hasta Ponta das Canas", "Agua tranquila, ideal con los peques"],
      ["13:00", "Almuerzo", "Pasticho (horno 180 °C, 30-40 min desde congelado)"],
      ["14:00", "Siesta de los peques", ""],
      ["16:30", "🍦 Jurerê Open", "Helados, música y parques"],
      ["18:00", "Piscina en casa", ""],
      ["20:00", "Cena", "Sobras de pasticho"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Canasvieiras: olas suaves y arena",
      "Paseo marítimo en Ponta das Canas",
      "Helado en Jurerê Open 🍦",
      "Piscina al volver"
    ],
    prep: [
      "Sacar el pasticho del freezer (descongelar en la heladera)",
      "Caja de playa: sombrilla, agua, fruta y protector",
      "Muda y toallas para los peques"
    ]
  },
  {
    f: "30/12", d: "Miércoles", tag: "Lagoa", tipo: "viaje", s: 1,
    res: "Dunas y sandboard en la Lagoa da Concepción. Pabellón criollo en casa y película navideña.",
    com: { des: "Panqueca con huevo", alm: "Pabellón criollo (carne mechada, arroz, caraotas negras y tajadas de plátano)", cen: "Huevos con arepa" },
    lug: "lagoa",
    nota: "🥩 Sacar la carne mechada del freezer por la mañana. Preparación de Nochevieja + 🎬 película navideña en familia.",
    ruta: [
      { de: "casa", a: "lagoa", km: 21, min: 35, txt: "Por la SC-401 y la Admar Gonzaga" },
      { de: "lagoa", a: "casa", km: 21, min: 35, txt: "Vuelta para el almuerzo" }
    ],
    tl: [
      ["07:45", "Despertar", "🥩 Sacar la carne mechada del freezer"],
      ["08:15", "Desayuno", "Panqueca con huevo"],
      ["09:00", "🚗 Salida a la Lagoa da Concepción", "≈ 21 km · 35 min"],
      ["10:00", "🏄 Dunas y sandboard con los niños", "Arena, toboganes y fotos. Agua y protector"],
      ["12:30", "🚗 Vuelta a casa", ""],
      ["13:30", "🍽️ Almuerzo: pabellón criollo", "Carne mechada + arroz + caraotas + tajadas"],
      ["14:30", "Siesta de los peques", ""],
      ["16:00", "🔥 Prep de Nochevieja", "Asado, ensaladas, uvas, espumante y postres"],
      ["17:00", "Merienda", "Snacks + helado de yogurt"],
      ["18:30", "Recarga de compra 🟡", "Última compra del año"],
      ["20:00", "Cena", "Huevos con arepa"],
      ["21:00", "🎬 Película navideña en familia", "Con palomitas y mantas"],
      ["22:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Sandboard en las dunas de la Lagoa 🏄",
      "Correr y rodar por la arena",
      "Película navideña en familia 🎬",
      "Ayudar a pelar plátanos para las tajadas"
    ],
    prep: [
      "Sacar la carne mechada del freezer (¡imprescindible!)",
      "Tener arroz, caraotas y plátanos para el pabellón",
      "Protector, gorras y agua para la Lagoa",
      "Dejar listas las uvas y el espumante para mañana",
      "Ver la hora de la película con los peques"
    ]
  },
  {
    f: "31/12", d: "Jueves", tag: "Nochevieja", tipo: "fest", s: 2,
    res: "Playa, asado, beach clubs en Jurerê y los fuegos de fin de año.",
    com: { des: "Arepa con fruta", alm: "Playa y asado", cen: "Asado con lentejas, ensaladas, uvas a las doce, espumante y pavlova con crema de queso crema, fresas, polvo dorado, frutas y topper" },
    lug: "jurere",
    nota: "Asado: 6 kg de carne (3 kg de cochino + 3 kg de pollo) + chorizo. Bebidas: agua con gas con hielo, té de jamaica y té navideño. Antes de las 12, preparar la bolsa de prosperidad y leer el mensaje de prosperidad.",
    tl: [
      ["08:30", "Despertar tranquilo", ""],
      ["09:00", "Desayuno", "Arepa con fruta"],
      ["10:30", "🏖️ Playa", "Última mañana de playa del año"],
      ["12:30", "🔥 Prender el asado", "6 kg de carne: 3 de cochino + 3 de pollo + chorizo"],
      ["13:30", "🍽️ Asado en la playa/casa", "Con ensaladas y lentejas 🫘"],
      ["15:00", "Siesta / descanso", "La noche será larga"],
      ["17:00", "🏖️ Beach clubs de Jurerê", "P12 y demás: ambiente de réveillon"],
      ["18:30", "🫘 Preparar las bolsas de prosperidad", "Canela, lentejas, arroz y moneda extranjera · una por persona"],
      ["20:00", "Preparar la cena y la mesa", "Uvas, espumante, pavlova"],
      ["21:30", "🎆 Cena de Nochevieja", "Asado + ensaladas + pavlova con polvo dorado"],
      ["23:50", "🍇 12 uvas y espumante", "En la playa, con vista a los fuegos"],
      ["00:00", "🎆 Fuegos en Jurerê + mensaje de prosperidad", "Guardar la bolsita en la cartera o caja familiar 💰"],
      ["00:30", "Celebrar y brindar", "¡Feliz Año Nuevo! 🥂"]
    ],
    ninos: [
      "Playa por la mañana",
      "Preparar su bolsa de prosperidad 🫘",
      "Contar las 12 uvas",
      "Ver los fuegos desde la playa (con protección auditiva si hace falta)"
    ],
    prep: [
      "Sacar la carne del freezer y tempranear el asado",
      "Comprar/recoger panes, ensaladas y hielo",
      "Tener listas: canela, lentejas, arroz, moneda extranjera, bolsitas de organza y listón",
      "Uvas 2,5 kg · espumante · hielo",
      "Polvo dorado y topper para la pavlova",
      "Trajes de baño, toallas y algo de abrigo para la noche"
    ]
  },
  {
    f: "01/01", d: "Viernes", tag: "Año Nuevo", tipo: "fest", s: 2,
    res: "Día de descanso: piscina en casa y sobras del asado.",
    com: { des: "Tranquilo: fruta y café", alm: "Sopa de pollo", cen: "Sobras de asado" },
    lug: "casa",
    nota: "Día de recuperación. Nada de apuros.",
    tl: [
      ["09:30", "Despertar tarde", "Merecido 😴"],
      ["10:00", "Desayuno tranquilo", "Fruta y café"],
      ["11:00", "Piscina en casa", "Mañana de agua y descanso"],
      ["13:30", "Almuerzo", "Sopa de pollo (calentar)"],
      ["14:30", "Siesta larga", ""],
      ["17:00", "Merienda", "Snacks + sobras de postres"],
      ["18:00", "Juegos en casa / paseo corto", ""],
      ["20:00", "Cena", "Sobras de asado (calentar)"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Piscina todo el rato 🏊",
      "Jugar con los regalos de Navidad",
      "Merienda con sobras de postres",
      "Baño largo y cuento"
    ],
    prep: [
      "Ordenar un poco la casa tras la fiesta",
      "Guardar las sobras del asado en porciones",
      "Reponer fruta y agua"
    ]
  },
  {
    f: "02/01", d: "Sábado", tag: "Cumple Aurora", tipo: "cumple", s: 2,
    res: "Playa de la Daniela, ideal con el bebé. Cumple de Aurora por la tarde y atardecer en coche a Santo Antônio de Lisboa 🌅.",
    com: { des: "Arepa, yuca y tortilla de vegetales", alm: "Escondidinho de carne", cen: "Pizza de pollo" },
    lug: "daniela",
    nota: "🎂 Momento del día: cantar el cumpleaños de Aurora 🎉. Al atardecer, paseo en coche a Santo Antônio de Lisboa: bahía, fotos y opción de cenar mariscos frente al agua 🌅.",
    ruta: [
      { de: "casa", a: "daniela", km: 3.5, min: 8, txt: "Hacia el noroeste, pasando Jurerê tradicional" },
      { de: "daniela", a: "santo-antonio", km: 12, min: 20, txt: "Al atardecer, hacia la bahía de Santo Antônio de Lisboa 🌅" },
      { de: "santo-antonio", a: "casa", km: 13, min: 22, txt: "Vuelta a casa después del atardecer" }
    ],
    tl: [
      ["08:00", "Despertar", ""],
      ["08:30", "Desayuno", "Arepa, yuca y tortilla de vegetales"],
      ["09:30", "🚗 Playa de la Daniela", "≈ 3.5 km · agua muy tranquila, ideal con el bebé"],
      ["12:30", "Almuerzo en casa", "Escondidinho de carne (horno 180 °C, 30 min)"],
      ["14:00", "Siesta de los peques", ""],
      ["16:00", "🎂 Preparar el cumple de Aurora", "Velas, decoración y mini torta"],
      ["16:30", "🎉 ¡Cantar el cumpleaños de Aurora!", "🎂 Velitas, canción y fotos"],
      ["17:30", "🚗 Salida en coche a Santo Antônio de Lisboa", "Atardecer frente a la bahía 🌅"],
      ["18:00", "🌅 Atardecer en Santo Antônio de Lisboa", "Paseo por la bahía y fotos. Opción de cenar mariscos frente al agua"],
      ["19:30", "🚗 Vuelta a casa", ""],
      ["20:00", "Cena", "Pizza de pollo"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Playa de la Daniela: agua tranquila para los más pequeños 🏖️",
      "Juegos en la arena",
      "¡Cantar el cumple de Aurora y soplar las velas! 🎂",
      "Atardecer en Santo Antônio de Lisboa 🌅",
      "Pizza para cenar 🍕"
    ],
    prep: [
      "Sacar el escondidinho del freezer (descongelar en la heladera)",
      "Comprar mini torta / velitas y decoración",
      "Cargar la cámara para el cumple",
      "Caja de playa con sombrilla para la Daniela",
      "Coche listo para el atardecer en Santo Antônio de Lisboa"
    ]
  },
  {
    f: "03/01", d: "Domingo", tag: "Fortaleza", tipo: "viaje", s: 2,
    res: "Fortaleza São José da Ponta Grossa, Praia do Forte y Trilha do Gravatá. Por la noche: torta de Luciano.",
    com: { des: "Arepa con queso", alm: "Escondidinho de pollo", cen: "Sushi" },
    lug: "fortaleza",
    nota: "Primer domingo del mes: visita guiada gratis con el Guia Manezinho. Por la noche, decorar la torta de Luciano y preparar el cumple.",
    ruta: [
      { de: "casa", a: "fortaleza", km: 6, min: 15, txt: "Camino de tierra en buen estado al final" },
      { de: "fortaleza", a: "praia-forte", km: 1, min: 5, txt: "Bajo la fortaleza, a pie" },
      { de: "praia-forte", a: "gravata", km: 2.5, min: 8, txt: "Corto traslado hasta el inicio de la trilha" },
      { de: "gravata", a: "casa", km: 7, min: 18, txt: "Vuelta por Praia do Forte" }
    ],
    tl: [
      ["07:45", "Despertar", ""],
      ["08:15", "Desayuno", "Arepa con queso"],
      ["09:00", "🚗 Salida a la Fortaleza São José", "≈ 6 km · 15 min"],
      ["09:30", "🏰 Visita guiada GRATIS (Guia Manezinho)", "1.er domingo del mes · murallas y vistas"],
      ["11:00", "🏖️ Praia do Forte", "Playa tranquila al pie de la fortaleza"],
      ["12:30", "Almuerzo", "Escondidinho de pollo (horno)"],
      ["14:00", "🌿 Trilha do Gravatá", "Caminata corta: agua, calzado y protector"],
      ["16:00", "🚗 Vuelta a casa", ""],
      ["17:00", "Merienda", "Snacks"],
      ["18:00", "🎂 Decorar la torta de Luciano", "Y preparar las cosas del cumple de mañana"],
      ["20:00", "Cena", "Sushi (pedir o comprar)"],
      ["21:30", "Niños a dormir", "Mañana hay fiesta 🎉"]
    ],
    ninos: [
      "Fortaleza: murallas, cañones y vistas",
      "Praia do Forte: arena y piedras",
      "Trilha do Gravatá (caminata corta) 🌿",
      "Decorar la torta de Luciano 🎂"
    ],
    prep: [
      "Sacar el escondidinho de pollo del freezer",
      "Reservar / encargar el sushi de la cena",
      "Calzado cómodo y agua para la trilha",
      "Tener listos: cobertura, velitas y decoración de la torta",
      "Protector y gorras"
    ]
  },
  {
    f: "04/01", d: "Lunes", tag: "Cumple Luciano", tipo: "cumple", s: 2,
    res: "¡El gran día de Luciano! Playa por la mañana y hamburguesas con torta por la tarde.",
    com: { des: "Panqueca con huevo", alm: "Hamburguesas", cen: "Torta de cumpleaños" },
    lug: "casa",
    nota: "🔥 Sesión 5 (04/01): recarga del 03 y prep del 06 (enrollados, pescado y hallacas extra).",
    tl: [
      ["08:00", "Despertar", "¡Feliz cumpleaños, Luciano! 🎂"],
      ["08:30", "Desayuno", "Panqueca con huevo"],
      ["09:30", "🏖️ Playa o piscina", "A elección del cumpleañero"],
      ["11:00", "🔥 Sesión de cocina", "Recarga del 03 · prep del 06: enrollados, pescado y hallacas extra"],
      ["13:00", "🍔 Almuerzo: ¡hamburguesas!", "Panes, carne, queso y todo lo que le gusta"],
      ["14:00", "Siesta de los peques", ""],
      ["16:30", "🎉 Fiesta de cumpleaños", "Juegos, música y regalos"],
      ["18:00", "🎂 ¡Soplar las velas!", "Torta de cumpleaños y fotos"],
      ["20:00", "Cena ligera", "Torta y sobras de la fiesta"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "Elegir el plan de la mañana: playa o piscina 🏖️",
      "¡Hamburguesas para el almuerzo! 🍔",
      "Fiesta: juegos, música y regalos 🎁",
      "Soplar las velas de la torta 🎂"
    ],
    prep: [
      "Recarga de compra 🟣 (03/01)",
      "Pan de hamburguesa, carne, queso y acompañamientos",
      "Poner la decoración antes de que despierte",
      "Música de fiesta y juegos preparados",
      "Cargar la cámara / móvil"
    ]
  },
  {
    f: "05/01", d: "Martes", tag: "Barco pirata", tipo: "viaje", s: 2,
    res: "¡Barco pirata Full desde el Trapiche de Canasvieiras! Vuelta sobre las 14:30.",
    com: { des: "Pan tostado con huevo", alm: "A bordo o al volver", cen: "Ensalada con sobras de asado" },
    lug: "trapiche",
    nota: "Cooler con snacks, sin vidro. Niños de 0 a 5 gratis. Check-in una hora antes.",
    ruta: [
      { de: "casa", a: "trapiche", km: 3, min: 8, txt: "Por la SC-401 hasta Canasvieiras" }
    ],
    tl: [
      ["07:30", "Despertar temprano", "Hoy es día de piratas 🏴‍☠️"],
      ["08:00", "Desayuno", "Pan tostado con huevo"],
      ["09:00", "🚗 Salida al Trapiche de Canasvieiras", "≈ 3 km · 8 min"],
      ["09:30", "⚓ Check-in del barco pirata", "1 h antes · Rua Antenor Borges 761"],
      ["10:30", "🏴‍☠️ ¡Zarpa el Barco Pirata Full!", "4 h de aventura: tesoros, cantos y vistas"],
      ["12:30", "🥪 Merienda a bordo", "Cooler con snacks (sin vidro)"],
      ["14:30", "Regreso al trapiche", ""],
      ["15:00", "🚗 Vuelta a casa", ""],
      ["15:30", "Siesta / descanso", "Rendidos de la aventura"],
      ["18:00", "Merienda y piscina", ""],
      ["20:00", "Cena", "Ensalada con sobras de asado"],
      ["21:30", "Niños a dormir", ""]
    ],
    ninos: [
      "¡Barco pirata! Cantar, buscar tesoros y disfrazarse 🏴‍☠️",
      "Merienda a bordo con vistas al mar",
      "Fotos de piratas en cubierta 📸",
      "Siesta larga al volver"
    ],
    prep: [
      "RESERVAR el barco (con 24 h de antelación, seña del 10% por Pix)",
      "Cooler con snacks y agua (¡sin vidro!)",
      "Documentos de los niños (0-5 gratis con documento)",
      "Gorras, protector y algo de abrigo por el viento",
      "Llevar bolsa seca para las cosas del barco"
    ]
  },
  {
    f: "06/01", d: "Miércoles", tag: "Reyes", tipo: "fest", s: 2,
    res: "Comida árabe en Sapiens y celebración de despedida en casa.",
    com: { des: "Arepa con chorizo y huevo", alm: "Comida fuera: árabe en Sapiens (Bread Pide)", cen: "Último día (recalentado): hallaca extra, enrollados de carne, chorizo, pescado y torta" },
    lug: "sapiens",
    nota: "Último día completo. Empacar con calma por la noche.",
    ruta: [
      { de: "casa", a: "sapiens", km: 13, min: 20, txt: "Por la SC-401 hasta Cachoeira do Bom Jesus" },
      { de: "sapiens", a: "casa", km: 13, min: 20, txt: "Vuelta por la tarde" }
    ],
    tl: [
      ["08:00", "Despertar", ""],
      ["08:30", "Desayuno", "Arepa con chorizo y huevo"],
      ["10:00", "Última playa / piscina", "Aprovechar hasta el final"],
      ["12:30", "🚗 Passeio Sapiens · comida árabe", "≈ 13 km · Bread Pide, cocina árabe"],
      ["15:00", "🚗 Vuelta a casa", ""],
      ["16:00", "Merienda y empezar a empacar", ""],
      ["18:00", "👑 Celebración final en casa", "Brindis de despedida de las vacaciones"],
      ["20:00", "Cena de despedida", "Recalentado: hallaca extra, enrollados, chorizo, pescado y torta"],
      ["22:00", "Empacar los equipajes", "Mañana hay que salir temprano"]
    ],
    ninos: [
      "Última mañana de playa / piscina",
      "Comida árabe: probar cosas nuevas 🫓",
      "Celebración de despedida 👑",
      "Empacar sus mochilas (¡ellos solos!)"
    ],
    prep: [
      "Empezar a empacar por la tarde",
      "Comer bien las últimas sobras del freezer",
      "Dejar los equipajes listos en la entrada",
      "Revisar que no quede nada en la heladera / la playa"
    ]
  },
  {
    f: "07/01", d: "Jueves", tag: "Vuelta", tipo: "viaje", s: 2,
    res: "Viaje de vuelta. No se cocina: llevar fruta, agua y sobras.",
    com: { des: "En ruta", alm: "Libre", cen: "—" },
    lug: "casa",
    nota: "No se cocina. Llevar fruta, agua y sobras.",
    tl: [
      ["07:00", "Despertar y desayuno rápido", ""],
      ["08:00", "Última revisión de la casa", "Ventanas, llaves, cosas olvidadas"],
      ["08:30", "🚗 Salida", "Llevar fruta, agua y sobras para el camino"],
      ["13:00", "Almuerzo en ruta", "Libre"],
      ["18:00", "Llegada a casa", "¡Hasta la próxima, Jurerê! 🌴"]
    ],
    ninos: [
      "Juegos y cuentos para el camino 🚗",
      "Merienda de viaje",
      "Ver las fotos del viaje en el coche"
    ],
    prep: [
      "Equipajes cerrados y en la entrada",
      "Snacks y agua para la ruta",
      "Llevar las sobras que aguanten el viaje",
      "Revisar la casa antes de salir"
    ]
  }
];

/* ---------- Semanas ---------- */
const SEMANAS = [
  {
    id: 1, titulo: "Semana 1", rango: "24 – 30 de diciembre",
    lema: "De la Nochebuena a las dunas",
    resumen: "Arranca la fiesta: Nochebuena y Navidad en familia, la primera gran excursión a Balneário Camboriú (museo espacial, acuario y parque de dinosaurios), el Centro de Florianópolis con el puente a pie, la salida en scooter con Andreina, las playas del norte y las dunas de la Lagoa da Concepción con el pabellón criollo del 30.",
    hitos: ["🎄 24/12 Nochebuena", "🎅 25/12 Navidad", "🦖 26/12 Balneário Camboriú", "🛴 28/12 Scooter con Andreina", "🏄 30/12 Sandboard en la Lagoa"],
    prepSem: [
      "Compra grande del 23/12 (cubre 23-26) + recargas del 26 y 30",
      "Sesiones de cocina: 18 (hallacada) · 23 · 25 tarde · 28 · 30",
      "Descongelar por orden: carne mechada (28-30), hallacas (28), pasticho (29), escondidinho (29)",
      "Cooler y muda listos para el 26 (Balneário) y el 30 (Lagoa)",
      "Materiales de Nochebuena: papel para el mensaje familiar, velas, toppers",
      "Confirmar la salida en scooter con Andreina (28)",
      "Bolsas de prosperidad: canela, lentejas, arroz, moneda extranjera, organza y listón"
    ]
  },
  {
    id: 2, titulo: "Semana 2", rango: "31 de diciembre – 7 de enero",
    lema: "Del réveillon al adiós",
    resumen: "La semana más intensa: réveillon en Jurerê con asado de 6 kg, lentejas de la suerte y bolsas de prosperidad; el cumpleaños de Aurora en la Daniela; la Fortaleza São José con la visita guiada gratis; el cumple de Luciano con hamburguesas; el barco pirata; la comida árabe en Sapiens y el viaje de vuelta.",
    hitos: ["🎆 31/12 Réveillon en Jurerê", "🎂 02/01 Cumple de Aurora", "🏰 03/01 Fortaleza São José", "🎂 04/01 Cumple de Luciano", "🏴‍☠️ 05/01 Barco pirata", "👑 06/01 Último día"],
    prepSem: [
      "Recarga del 30/12 (cubre 30-02) y recarga del 03/01 (cubre 03-07)",
      "Sesión de cocina del 04/01: recarga + prep del 06 (enrollados, pescado, hallacas extra)",
      "RESERVAR el barco pirata antes del 04/01 (seña del 10% por Pix)",
      "Comprar velitas, mini torta y decoración para los cumpleaños (02 y 04)",
      "Uvas, espumante, hielo y polvo dorado para el réveillon",
      "Empacar con calma la noche del 06",
      "Snacks y agua para el viaje de vuelta del 07"
    ]
  }
];

/* ---------- Actividades disponibles en la zona (catálogo, NO marcadas en el cronograma) ---------- */
const ACTIVIDADES_DISPONIBLES = [
  { id: "jurere-trad",  n: "Playa Jurerê Tradicional",                 cat: "playa",     c: [-27.4330, -48.4830], dir: "Jurerê Tradicional",                 nota: "Agua calma, ideal para los peques 👶",                                    opcion: 1 },
  { id: "namorados",    n: "Passeio dos Namorados",                    cat: "parque",    c: [-27.4356, -48.5078], dir: "Jurerê Internacional",                nota: "Paseo peatonal/ciclista de 2 km junto a la playa 🚲",                       opcion: 4 },
  { id: "campanario",   n: "Torre del IL Campanario",                  cat: "excursion", c: [-27.4252, -48.4412], dir: "Jurerê Internacional",                nota: "Mirador de 30 m, gratis, 8-20 h 📸",                                       opcion: 8 },
  { id: "sup",          n: "Canoa havaiana / SUP",                     cat: "excursion", c: [-27.4334, -48.4803], dir: "Playa Jurerê · SAL Va'a, Canajurê",     nota: "A la Fortaleza o a la Ilha del Francés 🌅",                                  opcion: 9 },
  { id: "sports",       n: "Jurerê Sports Center",                     cat: "parque",    c: [-27.4266, -48.4410], dir: "Jurerê Internacional",                nota: "Canchas de fútbol, vóley y beach tennis",                                    opcion: 10 },
  { id: "ingleses",     n: "Praia dos Ingleses",                       cat: "playa",     c: [-27.4294, -48.3965], dir: "Ingleses, norte de la isla",           nota: "Buggy y sandboard 🏄",                                                       opcion: 13 },
  { id: "acquashow",    n: "Acqua Show Park",                          cat: "excursion", c: [-27.4446, -48.4194], dir: "Jurerê, junto a la Fortaleza",          nota: "Parque acuático 🎢",                                                          opcion: 14 },
  { id: "santo-antonio",n: "Santo Antônio de Lisboa",                  cat: "comida",    c: [-27.5076, -48.5198], dir: "Santo Antônio de Lisboa",              nota: "Atardecer + cena de mariscos frente a la bahía 🌅",                          opcion: 15 },
  { id: "costa-lagoa",  n: "Barco a Costa da Lagoa",                   cat: "excursion", c: [-27.5350, -48.4566], dir: "Lagoa da Conceição",                   nota: "Restaurantes frente al agua, 30 min de travesía",                            opcion: 17 },
  { id: "barra-lagoa",  n: "Piscinas naturales de Barra da Lagoa",     cat: "playa",     c: [-27.5742, -48.4211], dir: "Barra da Lagoa",                       nota: "Piscinas naturales 🏊",                                                       opcion: 18 },
  { id: "fortalezas",   n: "Barco a las fortalezas",                   cat: "excursion", c: [-27.5867, -48.5572], dir: "Beira-Mar Norte, Centro",               nota: "Anhatomirim + Ratones",                                                      opcion: 20 },
  { id: "ribeirao",     n: "Ribeirão da Ilha",                         cat: "comida",    c: [-27.7200, -48.5646], dir: "Ribeirão da Ilha, sur de la isla",      nota: "Ostras recién sacadas + casario azoriano 🦪",                                opcion: 22 },
  { id: "beto-carrero", n: "Beto Carrero World",                       cat: "excursion", c: [-26.7950, -48.6040], dir: "Penha, ~2 h de coche",                   nota: "Parque temático 🎢 (día completo)",                                           opcion: 23 },
  { id: "praia-rosa",   n: "Praia do Rosa / Guarda do Embaú",          cat: "playa",     c: [-28.1295, -48.6417], dir: "Sur de Santa Catarina",                 nota: "Playas famosas del sur (día completo)",                                      opcion: 24 },
  { id: "sertanejo",    n: "Sertanejo no P12",                         cat: "evento",    c: [-27.4305, -48.4415], dir: "P12, Jurerê Internacional",             nota: "26, 28 y 30/12 · música en vivo",                                            opcion: "E1" },
  { id: "pre-carnaval", n: "Pré-carnaval (escolas de samba)",          cat: "evento",    c: [-27.5960, -48.5500], dir: "Praça XV, Centro",                      nota: "05–09/01",                                                                  opcion: "E2" },
  { id: "simone",       n: "Simone Mendes",                            cat: "evento",    c: [-27.4306, -48.4416], dir: "P12, Jurerê Internacional",             nota: "06/01 · R$160",                                                             opcion: "E3" }
];

/* Qué días del cronograma toca cada lugar (o ninguno → disponible) */
function diasDe(id) {
  const out = new Set();
  DIAS.forEach(d => {
    if (d.lug === id) out.add(d.f);
    (d.ruta || []).forEach(t => { if (t.de === id || t.a === id) out.add(d.f); });
  });
  return [...out];
}

/* Lista unificada de actividades para el mapa: marcadas + disponibles */
function actividadesDelMapa() {
  const marcadas = Object.keys(LUGARES).map(id => ({
    id, lugar: LUGARES[id], marcada: diasDe(id).length > 0, dias: diasDe(id), opcion: null
  }));
  const disponibles = ACTIVIDADES_DISPONIBLES.map(a => ({
    id: a.id, lugar: a, marcada: false, dias: [], opcion: a.opcion
  }));
  return [...marcadas, ...disponibles];
}

/* ---------- Reservas y compra de entradas (sitios oficiales) ---------- */
const RESERVAS = {
  trapiche:      { url: "https://escunaspirata.com.br/",                 texto: "Reservar el barco pirata",              nota: "Escunas Pirata · reserva online con descuento. Seña del 10% por Pix." },
  campeche:      { url: "https://ilhadocampeche.pmf.sc.gov.br/",         texto: "Reservar la visita (obligatorio)",      nota: "Sitio oficial de la Prefeitura. Cupo de 800 personas/día, sin cambios ni devoluciones." },
  "bc-aquario":  { url: "https://ingresso.oceanicaquarium.com.br/",      texto: "Comprar entradas · Oceanic Aquarium",   nota: "Grupo Oceanic. También hay pasaporte de 5 atracciones." },
  "bc-espacial": { url: "https://ingresso.oceanicaquarium.com.br/",      texto: "Comprar entradas · Space Adventure",    nota: "Abierto todos los días, 09:00-19:00 (entrada hasta las 18:00)." },
  "bc-jurasica": { url: "https://ingresso.aventurajurassica.com.br/",    texto: "Comprar entradas · Aventura Jurássica", nota: "Grupo Oceanic. Hay pasaporte combinado con acuario y museo espacial." },
  "beto-carrero":{ url: "https://www.betocarrero.com.br/",               texto: "Comprar entradas · Beto Carrero",       nota: "Penha, ~2 h de coche." }
};

/* Distancias y tiempos REALES por carretera desde casa (Jurerê).
   Calculadas con OSRM (perfil driving) el 23/12/2026. Origen único: casa. */
const DISTANCIAS_CASA = {
  "acquashow": { km: 8.4, min: 14 },
  "amoraeville": { km: 9.0, min: 14 },
  "barra-lagoa": { km: 33.7, min: 38 },
  "bc-aquario": { km: 106.3, min: 92 },
  "bc-espacial": { km: 106.6, min: 93 },
  "bc-jurasica": { km: 107.3, min: 94 },
  "beto-carrero": { km: 140.6, min: 118 },
  "campanario": { km: 8.7, min: 14 },
  "campeche": { km: 37.5, min: 44 },
  "canasvieiras": { km: 7.8, min: 13 },
  "casa": { km: 0, min: 0 },
  "costa-lagoa": { km: 20.7, min: 24 },
  "daniela": { km: 15.9, min: 19 },
  "fortaleza": { km: 10.9, min: 16 },
  "fortalezas": { km: 22.3, min: 24 },
  "gravata": { km: 11.8, min: 17 },
  "ingleses": { km: 9.3, min: 14 },
  "jurere": { km: 8.4, min: 14 },
  "jurere-open": { km: 8.6, min: 13 },
  "jurere-trad": { km: 8.2, min: 14 },
  "lagoa": { km: 25.1, min: 30 },
  "mercado": { km: 23.8, min: 26 },
  "namorados": { km: 8.6, min: 14 },
  "parque-pericles": { km: 8.6, min: 14 },
  "ponta-canas": { km: 9.6, min: 20 },
  "praia-forte": { km: 10.7, min: 16 },
  "praia-rosa": { km: 65.9, min: 61 },
  "pre-carnaval": { km: 24.2, min: 27 },
  "puente": { km: 23.8, min: 26 },
  "ribeirao": { km: 38.5, min: 43 },
  "santo-antonio": { km: 11.3, min: 15 },
  "sapiens": { km: 4.5, min: 5 },
  "sertanejo": { km: 8.4, min: 14 },
  "simone": { km: 8.4, min: 14 },
  "sports": { km: 8.4, min: 13 },
  "sup": { km: 8.2, min: 13 },
  "trapiche": { km: 7.7, min: 13 },
};

/* Cómo llegar desde la casa (Google Maps) */
function urlComoLlegar(lugar) {
  return `https://www.google.com/maps/dir/?api=1&origin=${LUGARES.casa.c.join(",")}&destination=${lugar.c.join(",")}&travelmode=driving`;
}
function urlEnGoogleMaps(lugar) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar.n + ", " + lugar.dir)}`;
}
/* Distancia desde casa: usa la distancia real por carretera (OSRM) y,
   si un lugar no está en la tabla, cae al cálculo en línea recta. */
function distanciaBase(lugar, id) {
  const d = id && DISTANCIAS_CASA[id];
  if (d) return d.km;
  const R = 6371, rad = d2 => d2 * Math.PI / 180;
  const [la1, lo1] = LUGARES.casa.c, [la2, lo2] = lugar.c;
  const a = Math.sin(rad(la2 - la1) / 2) ** 2 +
            Math.cos(rad(la1)) * Math.cos(rad(la2)) * Math.sin(rad(lo2 - lo1) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function duracionBase(id) {
  const d = id && DISTANCIAS_CASA[id];
  return d ? d.min : null;
}
function tiempoTexto(min) {
  if (min == null) return "";
  return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
}

/* ---------- Avisos ---------- */
const AVISOS = [
  ["🏴‍☠️ Barco pirata, 05/01", "Reservar con 24 h de antelación, seña del 10% por Pix. Full de 4 h, R$190 anticipado / R$210 el día. Niños de 0 a 5 años gratis (con documento). Check-in una hora antes en el Trapiche de Canasvieiras (Rua Antenor Borges 761). Cooler permitido sin vidro. Sale aunque llueva; se cambia o cancela gratis hasta 24 h antes."],
  ["🏰 Fortaleza, 03/01", "Entrada R$20 (niños menores de 5 gratis), pero el primer domingo del mes la visita guiada es gratis con el Guia Manezinho. Trilha do Gravatá: llevar agua, calzado y protector."],
  ["🎆 Réveillon", "Los fuegos oficiales de la ciudad son en Beira-Mar, Lagoa da Concepción e Ingleses. En Jurerê, los beach clubs tienen sus propios fuegos (P12 y demás). Nosotros: fuegos en Jurerê."],
  ["🚤 Ilha do Campeche, opcional", "Reserva online obligatoria: cupo de 800 personas por día, sin cambios ni devoluciones."],
  ["🌧️ Lluvias de la tarde", "En enero son chaparrones cortos. Plan B: Jurerê Open, piscina en casa, el museo espacial de Balneário o el centro."],
  ["🚗 Tráfico", "Sábados y domingos la isla se llena. Los paseos largos, mejor entre semana."],
  ["🏖️ Playa con cuatro peques", "Sombrilla, agua, fruta y protector. Mejores horas: temprano y después de las 16 h."],
  ["🫘 Bolsas de prosperidad", "31/12 antes de las 12: canela, lentejas, arroz y moneda extranjera en bolsitas de organza. A medianoche, guardarlas en la cartera o caja familiar."]
];


/* Iconos SVG genéricos de la interfaz */
const ICONOS_UI = {
  calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  mapa: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>',
  checklist: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  avisos: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>'
};
function iconoUI(nombre) {
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS_UI[nombre]}</svg>`;
}


/* ---------- Lista de compras por bloque (semana 1: 24-30/12 · semana 2: 31/12-07/01) ---------- */
const COMPRAS = [
  { id: "grande", titulo: "Compra grande", fecha: "23/12", cubre: "cubre 23-26", semanas: [1], items: [
    "Pernil de cerdo 2,5 kg · Osobuco 2 kg",
    "Pollo 1,2 kg · Carne para mechada 2 kg",
    "Papas 4 kg · Plátanos 5 · Romero",
    "Auyama, yuca, ñame, zanahorias, apio",
    "Cebollas, ajos, pimentones, limones, naranjas",
    "Lechuga, tomates, aguacates, manzanas",
    "Fresas · Rosca navidad: rúcula 200 g · Mango 2 · Jamón serrano 200 g",
    "Crema 1 L · Leche condensada 2 · Mascarpone 500 g",
    "Cacao en polvo 250 g · Queso crema 400 g",
    "Queso 700 g · Huevos 24 · Leche 2 L · Manteca",
    "Harina 1,5 kg · Azúcar · Edulcorante · Maicena",
    "Gelatina roja sin azúcar 2 sobres + topper de Navidad · Plantillas de lengua de gato",
    "Café · Té de jamaica · Té navideño · Harina de maíz",
    "Agua con gas 5 x 1,5 L · Hielo 3 kg",
    "Papel bonito para el mensaje familiar (24)",
    "Cereal infantil · Leche de fórmula (bebé)"
  ]},
  { id: "r26", titulo: "Recarga", fecha: "26/12", cubre: "cubre 27-29", semanas: [1], items: [
    "Harina de tapioca 500 g · Huevos 12",
    "Placas de pasticho + leche + queso + jamón",
    "Carne molida 1 kg (pasticho)",
    "Lechuga · Tomate · Aguacate",
    "Fruta 4 kg",
    "Fruta para papillas (cambur, lechoza)",
    "Hallacas: ya congeladas ✅"
  ]},
  { id: "r30", titulo: "Recarga", fecha: "30/12", cubre: "cubre 30-02", semanas: [1, 2], items: [
    "Asado del 31: 6 kg de carne (3 kg cochino + 3 kg pollo) + chorizo",
    "Pollo 2 kg (sopa de pollo del 01)",
    "Carne molida 2 kg (escondidinho del 02)",
    "Papa o yuca para puré · Queso para gratinar",
    "Queso y masa para tequeños",
    "Pizza de pollo (cena del 02)",
    "Uvas 2,5 kg · Torta negra · Espumante",
    "Lentejas cocidas 2 frascos (cena del 31 y bolsa de prosperidad)",
    "Polvo dorado comestible + topper (pavlova del 31)",
    "Agua con gas + hielo · Té de jamaica · Té navideño (bebidas del 31)",
    "Canela en rama · Arroz 1 kg (pabellón del 30 + bolsas de prosperidad) · Moneda extranjera · Bolsitas de organza + listón",
    "Caraotas negras 500 g · Plátano maduro (tajadas del pabellón del 30)",
    "Mini torta o velitas (cantar el cumple de Aurora, 02)",
    "Cambur · Mandarina · Lechoza · Ensaladas: lechuga, tomate, cebolla"
  ]},
  { id: "r03", titulo: "Recarga", fecha: "03/01", cubre: "cubre 03-07", semanas: [2], items: [
    "Pollo deshuesado 2 kg (escondidinho)",
    "Carne molida 2 kg (porcionada)",
    "Panes de hamburguesa 12 u + carne + queso",
    "Sushi (cena del 03)",
    "Pescado 2 kg · Chorizos · Carne para enrollados",
    "Pan tostado · Huevos",
    "Topper y decoración para la torta de Luciano (se decora la noche del 03)",
    "Frutas · Helado o torta",
    "Papillas del bebé → reponer"
  ]},
  { id: "snacks", titulo: "Snacks y meriendas", fecha: "24/12 → 07/01", cubre: "reponer en cada recarga", semanas: [1, 2], items: [
    "Dulce de lechosa · Galleta de arroz · Yogurt",
    "Agua con gas con limón y hielo",
    "Panquecas · Helado de yogurt",
    "Pan 1 kg · Jamón 1 kg · Queso 1 kg (sandwiches y snacks salados)",
    "Reponer pan, jamón, queso, yogurt y agua con gas en cada recarga"
  ]}
];

ICONOS_UI.comidas = '<path d="M6 3v7a2 2 0 0 0 4 0V3"/><path d="M8 3v18"/><path d="M17 3c-1.5 3-1.5 6 0 8v10"/>';


/* ---------- Contactos de emergencia (Florianópolis / Jurerê) ---------- */
const EMERGENCIA = {
  numeros: [
    { n: "190", nombre: "Policía Militar", desc: "Emergencias policiales, seguridad, robos" },
    { n: "192", nombre: "SAMU · Ambulancia", desc: "Emergencias médicas y accidentes" },
    { n: "193", nombre: "Bomberos", desc: "Incendios, rescates, ahogamientos" },
    { n: "197", nombre: "Policía Civil", desc: "Denuncias y comisarías" },
    { n: "153", nombre: "Guardia Municipal", desc: "Guardia de Florianópolis" },
    { n: "199", nombre: "Defensa Civil", desc: "Desastres naturales, inundaciones" }
  ],
  exterior: [
    { titulo: "📱 Desde un celular extranjero DENTRO de Brasil", txt: "Marca directamente 190, 192 o 193. Funcionan con roaming o con SIM brasileña, son gratis y no necesitas saldo ni código de área. No uses 911 ni 112: en Brasil los números correctos son 190 (policía), 192 (SAMU) y 193 (bomberos)." },
    { titulo: "🌎 Desde FUERA de Brasil", txt: "Los números cortos (190/192/193) NO se pueden marcar desde el exterior. Llama al número local con código de país y de área: +55 48 XXXX-XXXX (48 = Florianópolis). Ejemplo: UPA Norte +55 48 3261-0624." },
    { titulo: "🏙️ Desde otra ciudad de Brasil", txt: "Agrega 0 y el código de área: 0 48 XXXX-XXXX." },
    { titulo: "🗣️ Si no hablas portugués", txt: "Pide ayuda en español ('¿habla español?'), habla despacio y da tu ubicación exacta: 'Jurerê Internacional, Florianópolis, Santa Catarina'. Ten a mano la dirección de la casa y el mapa de este sitio." },
    { titulo: "📵 Si tu SIM no conecta a los números cortos", txt: "Marca el número local con +55 48, o pide a alguien con línea brasileña que llame por ti. En una emergencia médica también puedes ir directo a la UPA (está a unos 10 min)." }
  ],
  salud: [
    { nombre: "UPA Norte da Ilha · 24 h", tipo: "Urgencias públicas 24 h",
      tel: "+554832610624", telTxt: "(48) 3261-0624",
      dir: "R. Francisco Faustino Martins, s/n (SC-401 × SC-403), Ingleses / Vargem Grande",
      nota: "La urgencia más cercana a Jurerê (~10-15 min en coche). Atiende sin cita: heridas, fiebre, suturas, observación y pequeñas urgencias. Gratuita (SUS)." },
    { nombre: "SAMU 192", tipo: "Ambulancia", tel: "192", telTxt: "192",
      nota: "Si no puedes trasladarte. Di que estás en Jurerê Internacional y describe la dirección de la casa." },
    { nombre: "Hospital Universitário (HU) · Trindade", tipo: "Hospital público de referencia",
      dir: "R. Professora Maria Flora Pausewang, s/n, Trindade, Florianópolis",
      nota: "Para casos que requieran hospital (~40 min del norte de la isla)." },
    { nombre: "Atención privada / seguro de viaje", tipo: "Hospitales privados",
      nota: "Si tienes seguro de viaje o plan internacional, llama primero a tu aseguradora: te indicará el hospital conveniado más cercano (Baía Sul, Caridade u otros en el Centro)." }
  ],
  policia: [
    { nombre: "Policía Militar · 190", tipo: "Emergencias policiales", tel: "190", telTxt: "190",
      nota: "Robos, agresiones, seguridad en la playa o en la calle." },
    { nombre: "7ª Delegacia de Polícia Civil · Canasvieiras", tipo: "Comisaría más cercana a Jurerê",
      tel: "+554836654797", telTxt: "(48) 3665-4797",
      dir: "Rua Tertuliano Brito Xavier, 315, Canasvieiras",
      nota: "Denuncias, pérdida de documentos, objetos perdidos. En verano la Central de Plantão Policial (CPP) del norte atiende en la misma dirección." },
    { nombre: "Policía Civil · 197", tipo: "Información y comisarías", tel: "197", telTxt: "197", nota: "Orientación para denuncias." },
    { nombre: "Disque Denúncia · 181", tipo: "Denuncia anónima", tel: "181", telTxt: "181", nota: "Para denunciar sin identificarte." },
    { nombre: "Policía Federal · 194", tipo: "Documentos y fronteras", tel: "194", telTxt: "194", nota: "Temas migratorios, pasaportes y documentación de extranjeros." }
  ],
  utiles: [
    { nombre: "Farmacia 24 h", tipo: "Medicamentos",
      maps: "farmácia 24 horas Jurerê Florianópolis",
      nota: "En Jurerê y Canasvieiras hay farmacias (Droga Raia, Catarinense…). Busca la más cercana abierta ahora en el mapa." },
    { nombre: "Consulado o embajada de tu país", tipo: "Documentos perdidos",
      nota: "Si pierdes el pasaporte o necesitas ayuda consular, contacta el consulado de tu país en Brasil. Lleva copia digital del pasaporte y de los documentos de los niños." },
    { nombre: "Seguro de viaje y tarjetas", tipo: "Asistencia y bloqueos",
      nota: "Ten a mano el teléfono de emergencias de tu aseguradora (24 h) y el de bloqueo de tus tarjetas de crédito/débito." },
    { nombre: "Anfitrión de la casa", tipo: "Contacto local",
      nota: "Guarda en el móvil el teléfono del anfitrión o de la inmobiliaria: suele ser el canal más rápido para incidencias de la casa (llaves, agua, luz, internet)." }
  ]
};

/* Cómo llegar a una dirección escrita (Google Maps desde la casa) */
function urlComoLlegarDireccion(direccion) {
  return "https://www.google.com/maps/dir/?api=1&origin=" + LUGARES.casa.c.join(",") +
         "&destination=" + encodeURIComponent(direccion + ", Florianópolis") + "&travelmode=driving";
}

ICONOS_UI.emergencia = '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>';


/* ---------- Alojamiento (completar con los datos reales) ---------- */
const ALOJAMIENTO = {
  nombre: "Casa en Jurerê Internacional",
  direccion: "Jurerê Internacional, Florianópolis",
  telefonos: [],
  nota: "Piscina, freezer y playa a 5 min. Base de la estadía: aquí se cocina, se descongela y se sale a los paseos."
};


/* ---------- Huéspedes (datos para la compra de tickets) ---------- */
const HUESPEDES = [
  { id: "a1", rol: "Adulto 1" }, { id: "a2", rol: "Adulto 2" }, { id: "a3", rol: "Adulto 3" },
  { id: "a4", rol: "Adulto 4" }, { id: "a5", rol: "Adulto 5" },
  { id: "n1", rol: "Niño/a 1" }, { id: "n2", rol: "Niño/a 2" },
  { id: "n3", rol: "Niño/a 3" }, { id: "n4", rol: "Bebé (10 meses)" }
];

const CAMPOS_HUESPED = [
  ["nombre", "Nombre completo"],
  ["documento", "Nro. pasaporte o ID"],
  ["telefono", "Teléfono de contacto"],
  ["email", "Email"],
  ["habitacion", "Dirección de habitación"],
  ["emergenciaNombre", "Contacto de emergencia · nombre"],
  ["emergenciaTel", "Contacto de emergencia · teléfono"],
  ["sangre", "Tipo de sangre"],
  ["edad", "Edad"],
  ["sexo", "Sexo"],
  ["alergias", "Alergias"]
];


ICONOS_UI.huespedes = '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/><path d="M17 3.5a4 4 0 0 1 0 7.5M22 21v-2a5 5 0 0 0-3-4.6"/>';


/* ---------- Detalles del paquete de vacaciones ---------- */
const PAQUETE = {
  titulo: "Paquete de vacaciones · Jurerê 2026-2027",
  rango: "24/12/2026 → 07/01/2027 (15 días)",
  detalles: [
    ["Fechas", "24/12/2026 → 07/01/2027 (15 días)"],
    ["Comensales", "5 adultos + 4 niños: 2, 3 y 6 años + bebé de 10 meses"],
    ["Raciones", "Cantidades ajustadas a ≈ 6,5 raciones (los peques comen menos)"],
    ["Lugar", "Casa en Jurerê Internacional, Florianópolis · cerca de la playa (verano)"],
    ["Alojamiento", "Jurerê Internacional, Florianópolis"],
    ["Transporte", "Coche propio para los paseos"],
    ["Estilo de comida", "Comida lista: solo calentar · práctico · apto para niños"],
    ["Compras", "1 compra grande 23/12 + recargas 26/12 · 30/12 · 03/01"],
    ["Freezer", "Con espacio: congelo guisos, pastichos, escondidinhos, carnes y papillas"],
    ["Días especiales", "24 Nochebuena · 25 Navidad · 26 Camboriú · 27 Centro · 31 Playa+asado/Nochevieja · 02 Cumple Aurora · 04 Cumple Luciano · 06 Último día"],
    ["Sin azúcar", "Postres sin azúcar para los niños (pavlova, gelatina, crema)"],
    ["Bebé de 10 meses", "Papillas en cada comida (mismo guiso sin sal, triturado), congeladas en porciones. Cereal infantil y leche en la compra grande del 23"]
  ],
  regla: "Solo se cocina en las sesiones (18, 23, 25, 28, 30 y 04). El resto de días: sacar, calentar y servir."
};

ICONOS_UI.paquete = '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="M3 8l9 5 9-5M12 13v8"/>';
