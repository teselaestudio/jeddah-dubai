// ============================================================================
// Datos curados del viaje: Jeddah (26–29 Dic 2026) & Dubái (29 Dic – 2 Ene 2027)
// Énfasis especial en Arquitectura y Arte Contemporáneo
// ============================================================================

const ARCHITECTURAL_THREADS = [
  {
    tag: "Hilo 01 · Instituciones Hermanas",
    title: "Art Jameel & Serie Architects",
    leftTitle: "Hayy Jameel",
    leftSub: "Jeddah · 2021",
    rightTitle: "Jameel Arts Centre",
    rightSub: "Dubái · 2018",
    description:
      "Ambos centros de arte contemporáneo fueron proyectados por el estudio londinense Serie Architects para Art Jameel. En Jeddah apuestan por una fachada porosa orientada a patios comunitarios; en Dubái, por volúmenes blancos escalonados con jardines desérticos frente al Creek."
  },
  {
    tag: "Hilo 02 · Ingeniería Monumental",
    title: "El legado de SOM (Skidmore, Owings & Merrill)",
    leftTitle: "NCB Tower & Hajj Terminal",
    leftSub: "Jeddah · 1981–1983",
    rightTitle: "Burj Khalifa",
    rightSub: "Dubái · 2010",
    description:
      "El mismo estudio norteamericano definió dos épocas de la arquitectura en Oriente Medio: el brutalismo climático en travertino y las cubiertas tensiles de Gordon Bunshaft y Fazlur Rahman Khan en Jeddah, y tres décadas después el rascacielos más alto del planeta en Dubái."
  },
  {
    tag: "Hilo 03 · Arquitectura Vernácula",
    title: "Piedra de coral frente al clima",
    leftTitle: "Al-Balad (Rawashin)",
    leftSub: "Jeddah · s. XVII–XIX",
    rightTitle: "Al Fahidi (Barajeel)",
    rightSub: "Dubái · s. XIX",
    description:
      "Antes del aire acondicionado, ambas costas usaron piedra de coral y yeso para construir viviendas pasivas: en Jeddah, las monumentales celosías de madera (rawashin) filtran luz y brisa marina; en Dubái, las torres de viento (barajeel) capturan el aire en altura."
  }
];

const CATEGORY_LABELS = {
  arquitectura: "🏛 Arquitectura",
  arte: "🎨 Arte & Museos",
  cultura: "🕌 Patrimonio & Zocos",
  gratis: "🧭 Gratis / Local",
  gastronomia: "🍽 Gastronomía",
  aventura: "🏜 Mar Rojo & Desierto",
  nye: "🎆 Fin de Año",
  compras: "🛍 Compras"
};

const CATEGORY_COLORS = {
  arquitectura: "#b85d3b",
  arte: "#7c4dff",
  cultura: "#c69c53",
  gratis: "#00897b",
  aventura: "#1f5c63",
  gastronomia: "#2e7d32",
  nye: "#d81b60",
  compras: "#d81b60"
};

const ACCOMMODATIONS = {
  jeddah: {
    id: "home-jeddah",
    city: "jeddah",
    name: "Arabian Homes - Sierra Village Compound",
    shortName: "Sierra Village Compound",
    neighborhood: "Az Zahra District (cerca de Hera St / King Rd)",
    dates: "26 — 29 Dic 2026",
    lat: 21.6043,
    lng: 39.1269,
    note: "Tu base en Jeddah: muy bien situado entre el norte (Hayy Jameel y Mezquita Flotante a ~10 min) y el centro/sur (Corniche y Al-Balad).",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Arabian+Homes+Sierra+Village+Compound+Jeddah"
  },
  dubai: {
    id: "home-dubai",
    city: "dubai",
    name: "Hyatt Place Dubai Baniyas Square",
    shortName: "Hyatt Place Baniyas Sq.",
    neighborhood: "Baniyas Square, Deira (junto al Metro y Dubai Creek)",
    dates: "29 Dic 2026 — 2 Ene 2027",
    lat: 25.2693,
    lng: 55.3065,
    note: "Tu base en Dubái: a pie de los zocos de Deira, del abra hacia Al Fahidi y junto a la estación de Metro Baniyas Square (Línea Verde).",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hyatt+Place+Dubai+Baniyas+Square"
  }
};

const PLACES = [
  // ===================== JEDDAH (26–29 DIC) =====================
  {
    id: "al-balad",
    name: "Al-Balad (Casco Histórico UNESCO)",
    city: "jeddah",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Arquitectura Vernácula Hiyazí",
    year: "s. VII – XIX",
    neighborhood: "Al-Balad",
    bestTime: "Tarde y atardecer (16:00–20:00)",
    price: "Acceso libre",
    lat: 21.4858,
    lng: 39.1862,
    summary:
      "El corazón histórico de Jeddah y Patrimonio Mundial de la UNESCO. Callejones laberínticos flanqueados por casas-torre de piedra de coral del Mar Rojo y balcones de madera tallada (rawashin).",
    archNote:
      "Fíjate en la proporción vertical de los edificios (hasta 5 plantas) construidos con bloques de coral fósil (mangabi) reforzados con vigas horizontales de madera para absorber sismos y humedad salina. No te pierdas Beit Nassif (con su célebre rampa interior para que subieran camellos con suministros) y Beit Matbouli.",
    tip: "Combínalo con Souq Al-Alawi y el Red Sea Museum a pie. Al anochecer las celosías iluminadas son mágicas.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Al-Balad+Jeddah"
  },
  {
    id: "hayy-jameel",
    name: "Hayy Jameel",
    city: "jeddah",
    category: "arte",
    archArtHighlight: true,
    architect: "Serie Architects",
    year: "2021",
    neighborhood: "Al Muhammadiyah",
    bestTime: "Mañana o primera hora de la tarde",
    price: "Entrada gratuita (registro online)",
    lat: 21.6462,
    lng: 39.1156,
    summary:
      "El gran complejo creativo y de arte contemporáneo de Jeddah. Alberga galerías de exposiciones temporales, Hayy Cinema (el primer cine independiente de Arabia Saudí), estudios de artistas, librerías de diseño y cafés.",
    archNote:
      "Serie Architects reinterpretó el patio residencial tradicional saudí a escala cívica: un edificio de 17.000 m² con fachada de hormigón claro casi hermética al exterior pero porosa hacia su patio central, que actúa como plaza cultural sombreada.",
    tip: "Consulta la programación de Hayy Cinema y exposiciones de diciembre en su web. Perfecto para comer o tomar café de especialidad.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hayy+Jameel+Jeddah"
  },
  {
    id: "ncb-tower",
    name: "National Commercial Bank (NCB Tower)",
    city: "jeddah",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Gordon Bunshaft (SOM)",
    year: "1983",
    neighborhood: "Al-Balad / Corniche Sur",
    bestTime: "Mañana con sol lateral (09:30–11:30)",
    price: "Vista exterior (icono urbano)",
    lat: 21.4822,
    lng: 39.1806,
    summary:
      "Una de las obras maestras más influyentes del modernismo tardío en el mundo árabe: un prisma triangular monolítico revestido en travertino romano frente al Mar Rojo.",
    archNote:
      "En lugar de un rascacielos de vidrio expuesto al sol del desierto, Gordon Bunshaft diseñó una masa pétrea casi ciega en la que excavó tres gigantescos patios ajardinados de varias plantas. Las oficinas miran hacia esos patios en sombra, logrando refrigeración pasiva y vistas enmarcadas al mar.",
    tip: "Está a pocos minutos de Al-Balad; merece una parada dedicada para fotografiar su geometría brutalista desde distintos ángulos.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=National+Commercial+Bank+Tower+Jeddah"
  },
  {
    id: "hajj-terminal",
    name: "Hajj Terminal (Aeropuerto KAIA)",
    city: "jeddah",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Gordon Bunshaft & Fazlur Rahman Khan (SOM)",
    year: "1981 (Premio Aga Khan)",
    neighborhood: "Aeropuerto Internacional Rey Abdulaziz",
    bestTime: "Al llegar o salir en vuelo (vista aérea/exterior)",
    price: "Acceso restringido a vuelos de peregrinación / visible desde el entorno aeroportuario",
    lat: 21.7019,
    lng: 39.1465,
    summary:
      "Considerada una de las mayores hazañas de ingeniería estructural del siglo XX. Un 'pueblo sombreado' compuesto por 210 cubiertas tensiles en forma de tienda.",
    archNote:
      "Ganadora del Premio Aga Khan de Arquitectura. Sus membranas de fibra de vidrio recubiertas de teflón reflejan el 76% de la radiación solar, manteniendo el enorme espacio semiabierto hasta 15 °C más fresco que el exterior sin aire acondicionado convencional.",
    tip: "Pide ventanilla en el avión al aterrizar o despegar hacia Dubái: el patrón geométrico de las 210 carpas blancas desde el aire es inolvidable.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hajj+Terminal+Jeddah"
  },
  {
    id: "sculpture-museum",
    name: "Jeddah Open-Air Sculpture Museum",
    city: "jeddah",
    category: "arte",
    archArtHighlight: true,
    architect: "Obras de Henry Moore, Joan Miró, Calder, Arp, César",
    year: "Años 70–80 (reubicado 2013)",
    neighborhood: "Al Hamra / Corniche Central",
    bestTime: "Atardecer (16:30–18:30)",
    price: "Gratuito (abierto 24h)",
    lat: 21.5194,
    lng: 39.1566,
    summary:
      "Un parque costero de 7 km² junto al Mar Rojo que reúne una extraordinaria colección pública de más de 20 esculturas monumentales de maestros del arte moderno del siglo XX.",
    archNote:
      "Fruto del impulso visionario del exalcalde Mohamed Said Farsi en los años 70, que convirtió Jeddah en un museo urbano. Destacan obras originales de Henry Moore, Joan Miró, Alexander Calder, Jean Arp, Victor Vasarely y César Baldaccini dialogando con el horizonte marino.",
    tip: "Muy cerca de la Fuente del Rey Fahd; ideal para enlazar paseo artístico + puesta de sol frente al mar.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jeddah+Sculpture+Museum"
  },
  {
    id: "red-sea-museum",
    name: "Red Sea Museum (Bab Al-Bunt)",
    city: "jeddah",
    category: "arte",
    archArtHighlight: true,
    architect: "Edificio histórico Bab Al-Bunt restaurado",
    year: "Inaugurado recientemente",
    neighborhood: "Borde de Al-Balad",
    bestTime: "Mañana o tarde antes de pasear por Al-Balad",
    price: "Entrada general (~40–50 SAR)",
    lat: 21.4841,
    lng: 39.1802,
    summary:
      "Ubicado en la histórica aduana portuaria Bab Al-Bunt, explora la historia marítima, las rutas de comercio, la biodiversidad coralina y las interpretaciones artísticas contemporáneas del Mar Rojo.",
    archNote:
      "La intervención museográfica respeta la fábrica histórica del antiguo puerto de llegada de peregrinos y comerciantes, creando un puente narrativo perfecto entre la arquitectura patrimonial de Al-Balad y el arte contemporáneo saudí.",
    tip: "Junto a Culture Square; excelente alternativa cultural si teamLab Borderless sigue en cierre técnico.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Red+Sea+Museum+Jeddah"
  },
  {
    id: "athr-gallery",
    name: "Athr Gallery",
    city: "jeddah",
    category: "arte",
    archArtHighlight: true,
    architect: "Galería de Arte Contemporáneo",
    year: "Fundada en 2009",
    neighborhood: "Al Andalus / Tahlia",
    bestTime: "Tarde (16:00–20:00, cerrada viernes mañana)",
    price: "Entrada gratuita",
    lat: 21.5529,
    lng: 39.1528,
    summary:
      "La galería pionera del arte contemporáneo en Arabia Saudí. Espacio de referencia para descubrir a los artistas saudíes y de Oriente Medio más potentes del panorama internacional.",
    archNote:
      "Espacio expositivo minimalista que combina fotografía, instalación, escultura y nuevos medios. Imprescindible para tomar el pulso real a la escena artística local más allá de los grandes museos.",
    tip: "Verifica su horario de diciembre antes de ir (suele abrir de sábado a jueves).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Athr+Gallery+Jeddah"
  },
  {
    id: "al-rahmah-mosque",
    name: "Mezquita Al-Rahmah (Mezquita Flotante)",
    city: "jeddah",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Arquitectura Islámica Contemporánea",
    year: "1985",
    neighborhood: "Corniche Norte (Ash Shati)",
    bestTime: "Amanecer o atardecer (marea alta)",
    price: "Acceso gratuito",
    lat: 21.6426,
    lng: 39.1016,
    summary:
      "Construida sobre pilotes directamente sobre las aguas del Mar Rojo, ofrece la ilusión óptica de flotar sobre el mar durante la marea alta.",
    archNote:
      "Combina estructura moderna de hormigón blanco con una cúpula turquesa, arcos apuntados y amplios ventanales de vidrio coloreado que bañan el interior con luz reflejada desde el agua.",
    tip: "Está muy cerca de Hayy Jameel (a menos de 10 min en coche), así que encajan perfectamente el mismo día.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Al+Rahmah+Mosque+Jeddah"
  },
  {
    id: "al-tayebat",
    name: "Al-Tayebat International City Museum",
    city: "jeddah",
    category: "cultura",
    archArtHighlight: true,
    architect: "Complejo monumental neo-hiyazí",
    year: "Años 90",
    neighborhood: "Al Faisaliyah",
    bestTime: "Mañana (09:00–12:00)",
    price: "~80 SAR",
    lat: 21.5819,
    lng: 39.1773,
    summary:
      "Un colosal complejo museístico con apariencia de ciudad amurallada tradicional hiyazí, repleto de rawashin, patios y más de 300 salas con historia islámica, manuscritos y etnografía.",
    archNote:
      "Más allá de sus colecciones enciclopédicas, la propia arquitectura exterior e interior del complejo es un festín visual de carpintería tradicional, celosías y patios escalonados.",
    tip: "Dedica al menos 2 horas y lleva cámara: los patios exteriores y la luz de la mañana son espectaculares.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Al+Tayebat+International+City+Jeddah"
  },
  {
    id: "teamlab-jeddah",
    name: "teamLab Borderless Jeddah (⚠ Verificar apertura)",
    city: "jeddah",
    category: "arte",
    archArtHighlight: true,
    architect: "teamLab × Ministerio de Cultura Saudí",
    year: "2024",
    neighborhood: "Culture Square (Al-Arbaeen Lagoon)",
    bestTime: "Tarde",
    price: "~150 SAR",
    lat: 21.4911,
    lng: 39.1819,
    summary:
      "Museo permanente de arte digital inmersivo sin fronteras físicas, con más de 50 instalaciones interactivas que fluyen entre salas junto a la laguna de Al-Balad.",
    archNote:
      "Proyectado como un diálogo radical entre la arquitectura digital inmaterial y el perfil histórico de Al-Balad al otro lado de la laguna.",
    warning:
      "AVISO DIC 2026: Tiene un cierre temporal programado desde mediados de noviembre de 2026 con reapertura prevista el 1 de enero de 2027. Comprueba teamlab.art antes de planificar la visita.",
    tip: "Aunque esté cerrado por mantenimiento, el paseo exterior de Culture Square junto a la laguna ofrece grandes vistas hacia Al-Balad.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=teamLab+Borderless+Jeddah"
  },
  {
    id: "jeddah-corniche",
    name: "Jeddah Waterfront & Fuente del Rey Fahd",
    city: "jeddah",
    category: "cultura",
    archArtHighlight: false,
    architect: "Paisajismo urbano costero (30 km)",
    year: "Renovación 2017+",
    neighborhood: "Corniche / Ash Shati",
    bestTime: "Atardecer y noche (17:30–22:00)",
    price: "Gratuito",
    lat: 21.5157,
    lng: 39.1451,
    summary:
      "El vibrante paseo marítimo de 30 km junto al Mar Rojo, coronado por la Fuente del Rey Fahd, el chorro de agua más alto del mundo (hasta 312 metros).",
    archNote:
      "El nuevo Jeddah Waterfront integra pasarelas peatonales, pérgolas escultóricas contemporáneas, muelles y zonas ajardinadas con gran vida local al caer el sol.",
    tip: "Ver la fuente iluminada al anochecer desde el paseo de Al Hamra o cenando en Nafoura (Park Hyatt) es un clásico.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=King+Fahds+Fountain+Jeddah"
  },
  {
    id: "bayada-red-sea",
    name: "Excursión al Mar Rojo & Bayada Island",
    city: "jeddah",
    category: "aventura",
    archArtHighlight: false,
    architect: "Arrecifes de coral del Mar Rojo",
    year: "Naturaleza",
    neighborhood: "Salida desde Obhur Marina",
    bestTime: "Mañana (08:30–14:30)",
    price: "250–450 SAR (barco + snorkel)",
    lat: 21.7514,
    lng: 39.0672,
    summary:
      "Bautizada como 'las Maldivas de Arabia Saudí': bancos de arena blanca en mitad de aguas turquesas cristalinas y arrecifes de coral vírgenes ideales para snorkel y buceo.",
    archNote:
      "Curiosidad: los mismos arrecifes fósiles de este mar son los que suministraron la piedra de coral con la que se construyó todo Al-Balad.",
    tip: "Diciembre tiene temperatura ideal del agua y del aire (~26 °C). Reserva barco desde Obhur con 2–3 días de antelación.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bayada+Island+Jeddah"
  },
  {
    id: "souq-al-alawi",
    name: "Souq Al-Alawi & Cafés de Al-Balad",
    city: "jeddah",
    category: "compras",
    archArtHighlight: false,
    architect: "Mercado histórico tradicional",
    year: "Siglos de historia",
    neighborhood: "Al-Balad",
    bestTime: "Tarde / noche (17:00–21:30)",
    price: "Acceso libre (regateo habitual)",
    lat: 21.4847,
    lng: 39.1875,
    summary:
      "El zoco más antiguo y auténtico de Jeddah: especias aromáticas, perfumes de oud y almizcle, miel yemení, antigüedades, textiles y puestos callejeros de mutabbaq y soubia.",
    archNote:
      "El mercado serpentea entre las plantas bajas de las casas-torre históricas, manteniendo viva la escala peatonal original de la ciudad.",
    tip: "Prueba el mutabbaq recién hecho y la bebida tradicional soubia, o haz parada en uno de los cafés boutique restaurados dentro de casas antiguas.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Souq+Al+Alawi+Jeddah"
  },
  {
    id: "nafoura-dining",
    name: "Nafoura (Park Hyatt) & Escena Gastronómica",
    city: "jeddah",
    category: "gastronomia",
    archArtHighlight: false,
    architect: "Gastronomía frente al Mar Rojo",
    year: "Clásico contemporáneo",
    neighborhood: "Al Hamra / Obhur / Tahlia",
    bestTime: "Cena (20:00–22:30)",
    price: "Medio–Alto",
    lat: 21.5141,
    lng: 39.1536,
    summary:
      "Cena mediterránea y árabe a la brasa en terraza directa frente a la Fuente del Rey Fahd. Otras joyas culinarias: Niyyali (libanés top), Oia Beach Resort (atardecer en Obhur) y Section B (burgers artesanales locales).",
    archNote:
      "El complejo del Park Hyatt Jeddah combina arquitectura árabe-andaluza contemporánea con jardines acuáticos orientados hacia el mar.",
    tip: "Reserva mesa en terraza en Nafoura para la hora en que se ilumina la Fuente del Rey Fahd.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nafoura+Park+Hyatt+Jeddah"
  },
  {
    id: "zawiya-97",
    name: "Zawiya 97 (Espacio Creativo en Al-Balad)",
    city: "jeddah",
    category: "gratis",
    archArtHighlight: true,
    architect: "Casa histórica restaurada · Hub artesanal",
    year: "Comunidad creativa local",
    neighborhood: "Interior de Al-Balad",
    bestTime: "Mañana o tarde (10:00–19:00)",
    price: "Gratis",
    lat: 21.4876,
    lng: 39.1889,
    summary:
      "Escondido en los callejones menos turísticos de Al-Balad, su nombre viene de los 97° exactos hacia La Meca. Talleres de diseño contemporáneo, artesanía hiyazí y patios tranquilos con creativos locales.",
    archNote:
      "Ejemplo vivo de rehabilitación comunitaria de la arquitectura de coral sin convertirla en un parque temático: patios frescos, carpintería tradicional y nueva generación de diseñadores saudíes.",
    tip: "Ideal para resguardarte del sol del mediodía y charlar con artistas locales.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Zawiya+97+Al+Balad+Jeddah"
  },
  {
    id: "jeddah-fish-market",
    name: "Mercado Central de Pescado (Bangala)",
    city: "jeddah",
    category: "gratis",
    archArtHighlight: false,
    architect: "Mercado portuario tradicional",
    year: "Vida cotidiana local",
    neighborhood: "Puerto Histórico / Al-Balad Oeste",
    bestTime: "Mañana temprano (07:30–10:30)",
    price: "Gratis pasear (cocinado opcional muy barato)",
    lat: 21.4776,
    lng: 39.1774,
    summary:
      "Un baño de realidad 100% no turístico junto al puerto: pescadores, subastas ruidosas y montañas de pescado recién salido del Mar Rojo.",
    archNote:
      "El contraste entre la escala industrial-portuaria del mercado y la silueta moderna de la NCB Tower justo detrás es fotogénicamente brutal.",
    tip: "Truco local: compra pescado o gambas en los puestos y llévalo a los asadores contiguos; te lo limpian y cocinan a la brasa con pan y arroz por muy poco.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Central+Fish+Market+Jeddah"
  },
  {
    id: "al-saif-beach",
    name: "Playa de Al-Saif (Costa local del Sur)",
    city: "jeddah",
    category: "gratis",
    archArtHighlight: false,
    architect: "Costa abierta del Mar Rojo",
    year: "Plan local de atardecer",
    neighborhood: "Corniche Sur (Al-Saif)",
    bestTime: "Atardecer (16:30–18:30)",
    price: "Gratis",
    lat: 21.2584,
    lng: 39.1246,
    summary:
      "Lejos de las zonas comerciales del norte, esta playa amplia y sin artificios es donde las familias de Jeddah montan picnics, cometas y partidos al caer el sol.",
    archNote:
      "Horizonte completamente abierto del Mar Rojo sin rascacielos ni resorts privados, ideal para ver la vida local auténtica.",
    tip: "Mejor ir en Uber/Careem al final de la tarde y acordar la vuelta antes de que anochezca del todo.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Al+Saif+Beach+Jeddah"
  },
  {
    id: "al-arbaeen-walk",
    name: "Paseo Laguna Al-Arbaeen & Corniche Sur tranquila",
    city: "jeddah",
    category: "gratis",
    archArtHighlight: false,
    architect: "Frente marítimo histórico",
    year: "Paseo urbano",
    neighborhood: "Al-Hamra Sur / Laguna Al-Arbaeen",
    bestTime: "Tras el Asr y puesta de sol (16:30–19:00)",
    price: "Gratis",
    lat: 21.4945,
    lng: 39.1782,
    summary:
      "Los tramos menos masificados del paseo marítimo junto a Al-Hamra y la laguna Al-Arbaeen: brisa marina, vecinos caminando y vistas de Al-Balad reflejado en el agua.",
    archNote:
      "Una caminata urbana excelente para enlazar la ciudad histórica con el modernismo de los años 80 sin gastar un céntimo.",
    tip: "Perfecto para caminar al atardecer cuando la temperatura cae a ~23 °C.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Al+Arbaeen+Lagoon+Jeddah"
  },

  // ===================== DUBÁI (29 DIC – 2 ENE) =====================
  {
    id: "museum-of-the-future",
    name: "Museum of the Future",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Killa Design (Shaun Killa) & Buro Happold",
    year: "2022",
    neighborhood: "Sheikh Zayed Road (Trade Centre)",
    bestTime: "Mañana (09:30–11:30) + vista nocturna exterior",
    price: "~149 AED (¡reservar con antelación!)",
    lat: 25.2192,
    lng: 55.2819,
    summary:
      "Icono arquitectónico en forma de toroide asimétrico de acero inoxidable sin columnas interiores, cubierto de caligrafía árabe que actúa a la vez como estructura y ventanas.",
    archNote:
      "Diseñado con algoritmos paramétricos y una diagrid de acero autoportante de 2.400 miembros diagonales. La forma redonda simboliza la humanidad, el montículo verde la tierra, y el gran vacío central representa el futuro desconocido que aún está por escribir.",
    tip: "Las entradas suelen agotarse días antes en Navidad/Fin de Año. Reserva online cuanto antes; la parada de Metro Emirates Towers te deja justo delante.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Museum+of+the+Future+Dubai"
  },
  {
    id: "the-opus",
    name: "The Opus (ME Dubai)",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Zaha Hadid Architects",
    year: "2020",
    neighborhood: "Business Bay",
    bestTime: "Mediodía (luz en el atrio) y atardecer iluminado",
    price: "Acceso libre al lobby / café o cóctel en el atrio",
    lat: 25.1889,
    lng: 55.2671,
    summary:
      "Un cubo de vidrio de 20 plantas dramáticamente 'erosionado' en su centro por un vacío orgánico fluido. Es el único edificio en Dubái donde Zaha Hadid diseñó tanto el exterior como todos los interiores y el mobiliario.",
    archNote:
      "En realidad son dos torres independientes unidas por un podio y un puente asimétrico de 38 metros a 71 metros de altura. Entra al lobby del hotel ME Dubai para admirar las curvas sinuosas, los balcones ondulantes y el diseño espacial integral de Zaha Hadid.",
    tip: "Puedes entrar libremente al atrio y tomar un café o copa en Central Cosmo Tapas o el lounge para disfrutar el interior con calma.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Opus+by+OMNIYAT+Dubai"
  },
  {
    id: "alserkal-concrete",
    name: "Alserkal Avenue & Concrete (OMA)",
    city: "dubai",
    category: "arte",
    archArtHighlight: true,
    architect: "OMA (Rem Koolhaas) · Distrito creativo industrial",
    year: "2008 / Concrete 2017",
    neighborhood: "Al Quoz",
    bestTime: "Tarde (14:00–19:00)",
    price: "Acceso gratuito a la mayoría de galerías",
    lat: 25.1424,
    lng: 55.2261,
    summary:
      "El epicentro indiscutible del arte contemporáneo en Dubái: antiguas naves industriales transformadas en más de 40 galerías de vanguardia, estudios de diseño, Cinema Akil y cafés de especialidad.",
    archNote:
      "Joya obligatoria: Concrete, el primer proyecto construido por OMA (Rem Koolhaas) en los EAU. Reutiliza cuatro almacenes envueltos en hormigón oscuro pulverizado con vidrio incrustado y muros pivotantes/deslizantes de 8 metros que transforman completamente el espacio expositivo. Visita también Green Art Gallery, Lawrie Shabibi e Isabelle Van Den Eynde.",
    tip: "Toma un café en Nightjar Coffee Roasters o Wild & The Moon dentro de la avenida. Mejor ir en taxi/Uber (15 min desde Downtown).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Alserkal+Avenue+Dubai"
  },
  {
    id: "jameel-arts-centre",
    name: "Jameel Arts Centre",
    city: "dubai",
    category: "arte",
    archArtHighlight: true,
    architect: "Serie Architects",
    year: "2018",
    neighborhood: "Jaddaf Waterfront (Dubai Creek)",
    bestTime: "Final de la tarde y atardecer (16:00–19:30)",
    price: "Entrada gratuita (cerrado martes)",
    lat: 25.2244,
    lng: 55.3401,
    summary:
      "Institución independiente de arte contemporáneo junto al agua, hermana arquitectónica de Hayy Jameel en Jeddah. Galerías impecables, biblioteca de arte, parque de esculturas y vistas serenas al Creek.",
    archNote:
      "Serie Architects diseñó un conjunto de cajas blancas minimalistas de baja altura interconectadas por 7 patios ajardinados por la paisajista Anouk Vogel, inspirados en distintos ecosistemas desérticos del mundo. Un remanso de silencio arquitectónico frente al bullicio de Dubái.",
    tip: "A solo 5 minutos en coche de la Mohammed Bin Rashid Library; hazlos juntos. Revisa que no sea martes (día de cierre).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jameel+Arts+Centre+Dubai"
  },
  {
    id: "one-zaabeel",
    name: "One Za'abeel & The Link",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Nikken Sekkei",
    year: "2024",
    neighborhood: "Za'abeel (cerca de Dubai Frame)",
    bestTime: "Tarde / noche (luces y gastronomía)",
    price: "Vista exterior gratuita / restaurantes y pool con reserva",
    lat: 25.2279,
    lng: 55.2899,
    summary:
      "Dos torres unidas a 100 metros de altura por The Link: un puente horizontal de 230 metros que ostenta el récord mundial del voladizo (cantilever) habitado más largo del planeta.",
    archNote:
      "Proyectado por el estudio japonés Nikken Sekkei, el voladizo sobresale 67,5 metros en el vacío sobre una autopista activa de seis carriles. Alberga restaurantes de chefs con estrellas Michelin y la piscina infinita en azotea más larga de los EAU.",
    tip: "Muy cerca del Museum of the Future y del Dubai Frame; ideal para una cena arquitectónica especial o una copa con vistas.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=One+Zaabeel+Dubai"
  },
  {
    id: "expo-city-calatrava",
    name: "Expo City Dubai: Pabellón EAU, Al Wasl & Terra",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Santiago Calatrava / Adrian Smith+Gordon Gill / Grimshaw",
    year: "2021",
    neighborhood: "Expo City Dubai (Metro Red Line)",
    bestTime: "Tarde hasta el anochecer (15:00–20:00)",
    price: "Paseo libre / ~50–120 AED pabellones",
    lat: 24.9609,
    lng: 55.1507,
    summary:
      "Un auténtico parque temático de la arquitectura contemporánea mundial: el Pabellón de los EAU de Santiago Calatrava (28 alas cinéticas de halcón en fibra de carbono), la colosal cúpula de proyección 360° de Al Wasl Plaza y el pabellón sostenible Terra de Grimshaw.",
    archNote:
      "El Pabellón de los EAU de Calatrava abre y cierra sus alas móviles para captar energía solar o sombrear el edificio. Terra (Grimshaw) genera su propia energía con una marquesina fotovoltaica de 130 m y 'árboles energéticos'. Al caer la noche, Al Wasl Plaza se ilumina con proyecciones inmersivas.",
    tip: "En diciembre acoge además Winter City (mercado navideño/invernal). Se llega directo en la línea roja del Metro (estación Expo 2020).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Expo+City+Dubai"
  },
  {
    id: "etihad-museum",
    name: "Etihad Museum",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Moriyama & Teshima Architects",
    year: "2017",
    neighborhood: "Jumeirah 1",
    bestTime: "Mañana (10:00–12:00)",
    price: "~25 AED",
    lat: 25.2414,
    lng: 55.2699,
    summary:
      "Museo dedicado a la fundación de los Emiratos Árabes Unidos en 1971, ubicado junto a la histórica Union House donde se firmó la constitución.",
    archNote:
      "Un pabellón blanco escultórico de cubierta curva inspirada en un manuscrito doblado, sostenido por siete columnas inclinadas que representan las plumas con las que los siete emires firmaron la unión. Su transparencia y el estanque reflectante son pura poesía arquitectónica.",
    tip: "Visita muy tranquila, asequible y excelente para entender la meteórica transformación urbana de Dubái.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Etihad+Museum+Dubai"
  },
  {
    id: "mbr-library",
    name: "Mohammed Bin Rashid Library",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Architectural Consulting Group / Pickard Chilton",
    year: "2022",
    neighborhood: "Al Jaddaf (Dubai Creek)",
    bestTime: "Mañana o primera hora de la tarde",
    price: "Entrada gratuita (registro online o en puerta)",
    lat: 25.2248,
    lng: 55.3249,
    summary:
      "Imponente biblioteca cívica de 9 plantas y 54.000 m² frente al Creek, esculpida en forma de una rahla (atril tradicional islámico de madera abierto).",
    archNote:
      "Su monumental volumen en voladizo genera grandes sombras naturales y alberga un museo de manuscritos y tesoros bibliográficos en la planta superior ('Treasures of the Library') junto a sistemas robotizados de almacenamiento.",
    tip: "Está a una parada de metro (Creek) o 5 min en taxi del Jameel Arts Centre. Viste de forma respetuosa (hombros/rodillas cubiertos).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mohammed+Bin+Rashid+Library+Dubai"
  },
  {
    id: "burj-khalifa-opera",
    name: "Burj Khalifa, Dubai Opera & Fuentes",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Adrian Smith (SOM) & Janus Rostock (Atkins)",
    year: "2010 / 2016",
    neighborhood: "Downtown Dubai",
    bestTime: "Atardecer (16:30–19:30)",
    price: "Exterior gratis / At The Top desde ~179 AED",
    lat: 25.1972,
    lng: 55.2744,
    summary:
      "El edificio más alto del mundo (828 m) junto a la Dubai Opera (diseñada con la silueta de un dhow tradicional árabe) y el espectáculo coreografiado de The Dubai Fountain.",
    archNote:
      "La planta en 'Y' escalonada del Burj Khalifa (inspirada en la flor del desierto Hymenocallis) no es un capricho formal: rompe los vórtices de viento a gran altura reduciendo drásticamente las cargas estructurales.",
    tip: "Reserva la subida al mirador (planta 124/125 o 148) para las 16:30–17:00 y verás el cambio de luz del día a la noche. Rodea el lago hasta Dubai Opera para las mejores perspectivas.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Burj+Khalifa+Dubai"
  },
  {
    id: "al-fahidi",
    name: "Al Fahidi Historical Neighbourhood & Abra",
    city: "dubai",
    category: "cultura",
    archArtHighlight: true,
    architect: "Arquitectura vernácula emiratí (Barajeel)",
    year: "Finales s. XIX",
    neighborhood: "Bur Dubai (Dubai Creek)",
    bestTime: "Mañana (09:00–12:30)",
    price: "Acceso libre · Abra 1 AED en efectivo",
    lat: 25.2636,
    lng: 55.2972,
    summary:
      "El Dubái anterior a los rascacielos: callejuelas de piedra de coral y yeso coronadas por torres de viento (barajeel), galerías de arte independientes (como XVA Gallery), Coffee Museum y el cruce en barca tradicional (abra).",
    archNote:
      "Contrapunto exacto a Al-Balad en Jeddah. Las torres de viento cuadradas captan la brisa desde cualquier dirección y la canalizan hacia las estancias inferiores. Ideal para comparar soluciones vernáculas del Golfo y el Mar Rojo.",
    tip: "Desayuna o come en el patio de Arabian Tea House y luego cruza el Creek en abra (1 AED) hacia los zocos de Deira.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Al+Fahidi+Historical+Neighbourhood+Dubai"
  },
  {
    id: "d3-design-district",
    name: "Dubai Design District (d3)",
    city: "dubai",
    category: "arte",
    archArtHighlight: true,
    architect: "Foster + Partners (Masterplan) & estudios locales",
    year: "2015+",
    neighborhood: "d3 (junto a Business Bay)",
    bestTime: "Mediodía / tarde (12:00–18:00)",
    price: "Acceso libre",
    lat: 25.1867,
    lng: 55.2998,
    summary:
      "Distrito contemporáneo dedicado al diseño industrial, moda, arquitectura e interiorismo, con instalaciones de arte público, galerías, showrooms y cafeterías con vistas al skyline del Burj Khalifa.",
    archNote:
      "Calles peatonales sombreadas, arquitectura modular limpia y el mejor ambiente de estudios creativos de la ciudad. Gran mirador menos masificado hacia Downtown.",
    tip: "Excelente parada para comer en The Lighthouse (concept store + restaurante de diseño) o Akiba Dori.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+Design+District"
  },
  {
    id: "atlantis-palm-burj-arab",
    name: "Palm Jumeirah, Atlantis The Royal & Burj Al Arab",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: true,
    architect: "Kohn Pedersen Fox (Atlantis Royal) · Tom Wright (Burj Al Arab)",
    year: "1999 / 2023",
    neighborhood: "Palm Jumeirah & Umm Suqeim",
    bestTime: "Atardecer (The View at The Palm / Jumeirah Beach)",
    price: "Mirador The View desde ~100 AED",
    lat: 25.1389,
    lng: 55.1286,
    summary:
      "Dos hitos extremos de la arquitectura icónica costera: el perfil de vela del Burj Al Arab y la apilada silueta pixelada con puentes aéreos de Atlantis The Royal.",
    archNote:
      "Kohn Pedersen Fox deconstruyó el mega-resort tradicional en Atlantis The Royal en bloques escalonados con terrazas verdes, piscinas suspendidas y vacíos que permiten circular la brisa marina.",
    tip: "Sube a The View at The Palm (planta 52 de Palm Tower) para comprender la geometría artificial de la isla desde arriba.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Atlantis+The+Royal+Dubai"
  },
  {
    id: "dubai-frame",
    name: "Dubai Frame",
    city: "dubai",
    category: "arquitectura",
    archArtHighlight: false,
    architect: "Fernando Donis",
    year: "2018",
    neighborhood: "Zabeel Park",
    bestTime: "Mañana o atardecer",
    price: "~50 AED",
    lat: 25.2355,
    lng: 55.3003,
    summary:
      "Un monumental marco dorado de 150 metros de altura situado exactamente en la frontera visual entre el Dubái histórico (norte) y el Dubái de los rascacielos (sur).",
    archNote:
      "Concebido por el arquitecto Fernando Donis como un 'vacío que enmarca la ciudad' en lugar de añadir otro rascacielos más. Su pasarela superior tiene suelo de vidrio transparente.",
    tip: "Está a pocos minutos de One Za'abeel; se pueden ver juntos muy fácilmente.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+Frame"
  },
  {
    id: "deira-souks",
    name: "Zocos de Deira: Especias y Oro",
    city: "dubai",
    category: "compras",
    archArtHighlight: false,
    architect: "Mercados tradicionales cubiertos",
    year: "Tradicional",
    neighborhood: "Deira (norte del Creek)",
    bestTime: "Mañana (10:00–13:00) o tarde (16:00–19:30)",
    price: "Acceso libre",
    lat: 25.2712,
    lng: 55.2981,
    summary:
      "Al bajar del abra desde Al Fahidi te sumerges en montañas de azafrán, cardamomo, limas secas, incienso y los deslumbrantes escaparates del Gold Souk.",
    archNote:
      "Las pérgolas de madera y celosías contemporáneas que cubren los callejones del zoco mantienen el confort térmico sin perder el carácter tradicional.",
    tip: "El regateo es parte del juego en el Spice Souk y en el diseño/mano de obra del Gold Souk (el precio del oro por peso está regulado).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+Gold+Souk"
  },
  {
    id: "desert-safari",
    name: "Safari por el Desierto de Dubái",
    city: "dubai",
    category: "aventura",
    archArtHighlight: false,
    architect: "Reserva de Conservación del Desierto (DDCR)",
    year: "Naturaleza",
    neighborhood: "Desierto de Lahbab / DDCR (~45 min)",
    bestTime: "Tarde y noche (14:30–21:30)",
    price: "200–700 AED según tipo (estándar o heritage en Land Rover vintage)",
    lat: 24.8358,
    lng: 55.6612,
    summary:
      "Dunas rojizas al atardecer en 4x4 (o en Land Rover vintage en versión conservación sin masificación), sandboarding, observación de estrellas y cena beduina.",
    archNote:
      "Si buscas estética y autenticidad por encima del espectáculo turístico masivo, elige un operador de conservación como Platinum Heritage (campamentos de arquitectura beduina tradicional en madera y piedra).",
    tip: "En diciembre/enero la temperatura en el desierto cae rápido al ponerse el sol (~13–15 °C): lleva chaqueta o sudadera.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+Desert+Conservation+Reserve"
  },
  {
    id: "arabian-tea-house",
    name: "Arabian Tea House & Gastronomía Emiratí",
    city: "dubai",
    category: "gastronomia",
    archArtHighlight: false,
    architect: "Patio tradicional restaurado",
    year: "Clásico de Al Fahidi",
    neighborhood: "Al Fahidi Historical Neighbourhood",
    bestTime: "Desayuno tardío o comida (10:30–14:30)",
    price: "Medio (~80–130 AED/persona)",
    lat: 25.2633,
    lng: 55.2997,
    summary:
      "Patio sombreado de bancos turquesa, cortinas blancas y buganvillas para probar desayuno emiratí (chebab, balaleet), machboos, luqaimat con sirope de dátil y limonada con menta.",
    archNote:
      "Un ejemplo encantador de arquitectura doméstica de patio interior adaptada a la hospitalidad contemporánea.",
    tip: "Para cocina emiratí más contemporánea o alta gastronomía, suma Orfali Bros Bistro (estrella Michelin en Wasl 51) o Moonrise.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Arabian+Tea+House+Al+Fahidi+Dubai"
  },
  {
    id: "dubai-mall-festive",
    name: "The Dubai Mall & Mercados Festivos de Invierno",
    city: "dubai",
    category: "compras",
    archArtHighlight: false,
    architect: "DP Architects / Madinat Jumeirah",
    year: "2008",
    neighborhood: "Downtown & Madinat Jumeirah",
    bestTime: "Tarde / noche",
    price: "Acceso libre",
    lat: 25.1985,
    lng: 55.2796,
    summary:
      "Uno de los centros comerciales más grandes del mundo (con cascada interior de los buceadores de perlas, Chinatown, librería Kinokuniya y acuario) más los mercados invernales al aire libre en Madinat Jumeirah.",
    archNote:
      "En The Dubai Mall merece la pena asomarse al Zoco Al Bahar contiguo por el puente peatonal y a la librería japonesa Kinokuniya (excelente sección de arquitectura y diseño).",
    tip: "El Madinat Jumeirah Festive Market suele estar activo hasta finales de diciembre con vistas al Burj Al Arab.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Dubai+Mall"
  },
  {
    id: "nye-dubai-hub",
    name: "Nochevieja en Dubái (31 Dic · Fuegos & Drones)",
    city: "dubai",
    category: "nye",
    archArtHighlight: false,
    architect: "Más de 40 espectáculos simultáneos",
    year: "31 Dic 2026 – 1 Ene 2027",
    neighborhood: "Downtown / Palm / Bluewaters / Creek Harbour",
    bestTime: "Llegar antes de las 16:30–17:00 (zonas públicas)",
    price: "Desde gratis hasta cenas gala / rooftops",
    lat: 25.1943,
    lng: 55.2752,
    summary:
      "Espectáculo mundial de láser, luz y pirotecnia en el Burj Khalifa, fuegos sincronizados en toda Palm Jumeirah, shows de drones en Bluewaters/JBR y vistas panorámicas del skyline desde Dubai Creek Harbour.",
    archNote:
      "Para fotografía arquitectónica limpia del skyline de Downtown + fuegos sin el colapso de pies en el Boulevard, Dubai Creek Harbour o un rooftop en DIFC/Business Bay son opciones maestras.",
    tip: "Consulta la sección Especial Fin de Año más abajo para elegir zona y planificar los cortes de tráfico desde las 16:00.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Burj+Park+Dubai"
  },
  {
    id: "dubai-metro-scenic",
    name: "Ruta Escénica en Metro Elevado (Línea Roja + Verde)",
    city: "dubai",
    category: "gratis",
    archArtHighlight: true,
    architect: "Viaducto panorámico sin conductor (Aedas)",
    year: "2009",
    neighborhood: "De Baniyas Sq (Verde) a Sheikh Zayed Rd / Marina (Roja)",
    bestTime: "Atardecer / Hora azul (17:00–18:30)",
    price: "Solo billete de metro (~5–7 AED)",
    lat: 25.2175,
    lng: 55.2801,
    summary:
      "El mejor 'mirador móvil' de Dubái: el metro no tiene conductor, así que puedes pegarte al cristal delantero o trasero del tren y sobrevolar Sheikh Zayed Road entre rascacielos.",
    archNote:
      "Haz dos tramos clave: 1) Línea Roja elevada de World Trade Centre → Emirates Towers (pasas literalmente rozando el Museum of the Future) → Burj Khalifa → Business Bay → Sobha Realty (Marina). 2) Línea Verde directo desde tu hotel (Baniyas Square) hasta Creek Station viendo la transición del Dubái antiguo al Creek.",
    tip: "En el vagón trasero (Standard, sentido opuesto a Gold Class) tienes el mismo ventanal panorámico gigante sin pagar suplemento Gold.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Emirates+Towers+Metro+Station+Dubai"
  },
  {
    id: "creek-viewing-point",
    name: "The Viewing Point (Dubai Creek Harbour)",
    city: "dubai",
    category: "gratis",
    archArtHighlight: true,
    architect: "Pasarela en voladizo de 70 m sobre el agua",
    year: "2022",
    neighborhood: "Dubai Creek Harbour",
    bestTime: "Atardecer (16:45–18:30)",
    price: "Gratis",
    lat: 25.2063,
    lng: 55.3446,
    summary:
      "Una pasarela peatonal de acero de 70 metros que sobresale 26 metros sobre el agua: la mejor panorámica gratuita, limpia y tranquila del skyline entero de Downtown y el Burj Khalifa.",
    archNote:
      "Un voladizo minimalista de acero revestido en tonos cálidos que enmarca el horizonte sin cristales ni vallas molestas para fotografiar arquitectura al atardecer.",
    tip: "A solo 10–15 min en taxi desde Creek Metro Station (Línea Verde directa desde tu hotel en Baniyas Square).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Viewing+Point+Dubai+Creek+Harbour"
  },
  {
    id: "ras-al-khor-flamingos",
    name: "Ras Al Khor Wildlife Sanctuary (Flamencos + Skyline)",
    city: "dubai",
    category: "gratis",
    archArtHighlight: false,
    architect: "Observatorios de madera frente al humedal",
    year: "Reserva natural urbana",
    neighborhood: "Ras Al Khor (junto al Creek)",
    bestTime: "Mañana temprano (08:30–10:30)",
    price: "Gratis (incluye prismáticos en el observatorio)",
    lat: 25.1952,
    lng: 55.3243,
    summary:
      "Uno de los contrastes más surrealistas de la ciudad: cientos de flamencos rosas salvajes en un humedal protegido con el Burj Khalifa y los rascacielos recortándose justo detrás.",
    archNote:
      "Tres casetas de madera (especialmente el 'Flamingo Hide') integradas discretamente en los manglares para observar aves en silencio absoluto.",
    tip: "Muy cerca de Dubai Creek Harbour y del Jameel Arts Centre; perfecto para una mañana diferente y cero turística.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Flamingo+Hide+Ras+Al+Khor+Dubai"
  },
  {
    id: "satwa-street-art",
    name: "Murales de Al Satwa (Street Art & Dubái real)",
    city: "dubai",
    category: "gratis",
    archArtHighlight: true,
    architect: "Galería urbana al aire libre (2nd December St)",
    year: "Arte urbano contemporáneo",
    neighborhood: "Al Satwa",
    bestTime: "Tarde (15:30–18:00)",
    price: "Gratis",
    lat: 25.2266,
    lng: 55.2741,
    summary:
      "El Dubái más auténtico y menos pulido: callejuelas de barrio popular convertidas en una galería de murales gigantes sobre cultura emiratí, fauna y oficios tradicionales.",
    archNote:
      "Edificios bajos de los años 70–80 con una escala humana casi desaparecida en el resto de la ciudad, transformados por muralistas internacionales y locales.",
    tip: "Remata el paseo tomando un karak chai (2 AED) y un paratha recién hecho en cualquier cafetería de barrio (como Ravi Restaurant o cafeterías locales).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=2nd+December+Street+Murals+Satwa+Dubai"
  },
  {
    id: "dubai-water-canal",
    name: "Dubai Water Canal: Puente de la Tolerancia y Cascada",
    city: "dubai",
    category: "gratis",
    archArtHighlight: true,
    architect: "Puentes peatonales escultóricos",
    year: "2016",
    neighborhood: "Al Safa / Business Bay",
    bestTime: "Noche / atardecer (18:00–21:00)",
    price: "Gratis",
    lat: 25.1846,
    lng: 55.2528,
    summary:
      "Paseo peatonal junto al canal artificial de 3,2 km con puentes colgantes iluminados (como el Tolerance Bridge), la cascada mecánica bajo Sheikh Zayed Road y vistas limpias al Burj Khalifa.",
    archNote:
      "El Puente de la Tolerancia destaca por su arco metálico de 210 metros suspendido sobre el agua, creando perspectivas arquitectónicas nocturnas espectaculares sin multitudes.",
    tip: "Muy cerca de The Opus (Zaha Hadid) y Business Bay; ideal para caminar al anochecer.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tolerance+Bridge+Dubai+Water+Canal"
  }
];

const NYE_SPOTS = [
  {
    name: "Downtown & Burj Khalifa",
    price: "Gratis (Boulevard) · ~1.750+ AED (Burj Park)",
    desc: "El espectáculo icónico de láser, LED y fuegos artificiales. Si vas a zona gratuita, llega antes de las 17:00. Para Burj Park recoge la pulsera entre el 26 y el 30 dic."
  },
  {
    name: "Dubai Creek Harbour",
    price: "Gratis / Restaurantes paseo",
    desc: "Alternativa arquitectónica brillante: ves el skyline completo de Downtown (con el Burj Khalifa) reflejado en el agua, fuegos propios y menos aglomeración que el centro."
  },
  {
    name: "JBR, Bluewaters & Dubai Marina",
    price: "Gratis playa / Restaurantes paseo",
    desc: "Ambiente festivo junto al mar con espectáculos de drones y múltiples fuegos artificiales sincronizados sobre la costa y Ain Dubai."
  },
  {
    name: "Palm Jumeirah & Atlantis",
    price: "Cenas gala / Boardwalk",
    desc: "Pirotecnia masiva a lo largo de toda la media luna de la Palmera. Restaurantes panorámicos top como SUSHISAMBA (planta 51) o cenas gala frente al mar."
  },
  {
    name: "Rooftops con vista frontal",
    price: "Alto · Reserva imprescindible",
    desc: "CE LA VI (Address Sky View, vista frontal al Burj), At.mosphere (planta 122), Mott 32 (planta 73) o L'Amo Bistro del Mare (Dubai Harbour)."
  },
  {
    name: "Global Village (Plan alternativo)",
    price: "Entrada económica",
    desc: "Ideal si buscas algo distinto: celebra hasta 7 cuentas atrás distintas con fuegos artificiales cada hora según los husos horarios del mundo."
  }
];

const ITINERARY = [
  {
    id: "day-1",
    date: "26 Dic",
    weekday: "Sábado",
    city: "Jeddah",
    title: "Llegada, Al-Balad y el modernismo de SOM",
    theme: "Patrimonio UNESCO + Brutalismo Climático",
    slots: [
      {
        id: "d1-1",
        time: "Mañana / Mediodía",
        title: "Llegada a Jeddah (atento a la Hajj Terminal desde el avión)",
        desc: "Traslado en Uber/Careem al hotel y descanso breve. Si pasas por el entorno del aeropuerto, busca las cubiertas tensiles de SOM."
      },
      {
        id: "d1-2",
        time: "15:00",
        title: "NCB Tower (Gordon Bunshaft) + Red Sea Museum",
        desc: "Arranca el foco arquitectónico admirando el prisma de travertino de la NCB Tower y entra al Red Sea Museum en el edificio histórico Bab Al-Bunt."
      },
      {
        id: "d1-3",
        time: "16:45",
        title: "Atardecer en Al-Balad, Beit Nassif y Souq Al-Alawi",
        desc: "Recorre las casas-torre de piedra de coral y sus rawashin al caer el sol. Piérdete por Souq Al-Alawi, prueba mutabbaq y toma un café hiyazí en una casa restaurada."
      },
      {
        id: "d1-4",
        time: "20:30",
        title: "Cena frente a la Fuente del Rey Fahd (Nafoura o Corniche)",
        desc: "Primera noche frente al Mar Rojo viendo el chorro iluminado de 312 metros."
      }
    ]
  },
  {
    id: "day-2",
    date: "27 Dic",
    weekday: "Domingo",
    city: "Jeddah",
    title: "Arte contemporáneo, Serie Architects y esculturas junto al mar",
    theme: "Arte Contemporáneo + Arquitectura Moderna",
    slots: [
      {
        id: "d2-1",
        time: "10:00",
        title: "Hayy Jameel (Serie Architects)",
        desc: "Dedica la mañana al gran centro cultural de Jeddah: arquitectura de patios, exposiciones temporales, estudios locales y café de especialidad."
      },
      {
        id: "d2-2",
        time: "13:00",
        title: "Mezquita Al-Rahmah (Mezquita Flotante) & Corniche Norte",
        desc: "A pocos minutos de Hayy Jameel. Contempla cómo la estructura blanca y su cúpula turquesa se proyectan sobre el Mar Rojo."
      },
      {
        id: "d2-3",
        time: "16:00",
        title: "Athr Gallery + Museo de Esculturas al Aire Libre",
        desc: "Visita la galería pionera del arte contemporáneo saudí y baja al atardecer al Open-Air Sculpture Museum para ver obras de Henry Moore, Miró y Calder frente al mar."
      },
      {
        id: "d2-4",
        time: "20:00",
        title: "Cena contemporánea (Niyyali o Section B)",
        desc: "Noche relajada en la zona de Al Andalus / Tahlia Street."
      }
    ]
  },
  {
    id: "day-3",
    date: "28 Dic",
    weekday: "Lunes",
    city: "Jeddah",
    title: "Mar Rojo (Bayada Island) y Al-Tayebat",
    theme: "Naturaleza Marina + Arquitectura Neo-Hiyazí",
    slots: [
      {
        id: "d3-1",
        time: "08:30",
        title: "Excursión en barco y snorkel en Bayada Island",
        desc: "Salida desde Obhur Marina hacia los arrecifes de coral y bancos de arena turquesa del Mar Rojo. Regreso a primera hora de la tarde."
      },
      {
        id: "d3-2",
        time: "15:30",
        title: "Al-Tayebat International City Museum",
        desc: "Explora este monumental complejo de estética tradicional hiyazí, sus patios y sus colecciones de arte islámico e historia regional."
      },
      {
        id: "d3-3",
        time: "18:30",
        title: "Atardecer y cena de despedida en Obhur (Oia Beach) o Jeddah Waterfront",
        desc: "Última noche en Arabia Saudí disfrutando la brisa de diciembre junto al agua."
      }
    ]
  },
  {
    id: "day-4",
    date: "29 Dic",
    weekday: "Martes",
    city: "Jeddah → Dubái",
    title: "Vuelo a Dubái y primer contacto con Downtown",
    theme: "Transición + Iconos Verticales (SOM)",
    slots: [
      {
        id: "d4-1",
        time: "Mañana",
        title: "Vuelo Jeddah (JED) → Dubái (DXB)",
        desc: "Vuelo directo (~2h 45m). Al llegar a Dubái, saca tu tarjeta Nol Silver para el Metro."
      },
      {
        id: "d4-2",
        time: "16:30",
        title: "Atardecer en Burj Khalifa (At The Top) y Dubai Opera",
        desc: "Cierra el círculo del hilo arquitectónico de SOM subiendo al rascacielos más alto del mundo y paseando junto a la silueta de dhow de Dubai Opera."
      },
      {
        id: "d4-3",
        time: "19:30",
        title: "The Dubai Fountain, Zoco Al Bahar y The Dubai Mall",
        desc: "Espectáculo de fuentes, librería Kinokuniya (sección arquitectura) y cena con vistas a la torre iluminada."
      }
    ]
  },
  {
    id: "day-5",
    date: "30 Dic",
    weekday: "Miércoles",
    city: "Dubái",
    title: "El gran circuito de Arquitectura y Arte Contemporáneo",
    theme: "Killa · Zaha Hadid · OMA · Serie Architects",
    slots: [
      {
        id: "d5-1",
        time: "09:30",
        title: "Museum of the Future (Killa Design)",
        desc: "Visita el interior y rodea el toroide de acero y caligrafía árabe. (Entrada reservada previamente)."
      },
      {
        id: "d5-2",
        time: "12:00",
        title: "The Opus / ME Dubai (Zaha Hadid Architects)",
        desc: "Entra al espectacular atrio fluido de Business Bay y tómate un café observando el diseño integral de Zaha Hadid."
      },
      {
        id: "d5-3",
        time: "14:00",
        title: "Alserkal Avenue & Concrete (OMA / Rem Koolhaas)",
        desc: "Tarde completa de arte contemporáneo en Al Quoz: Concrete de OMA, Green Art Gallery, Lawrie Shabibi, Cinema Akil y comida en Nightjar."
      },
      {
        id: "d5-4",
        time: "17:00",
        title: "Atardecer en Jameel Arts Centre (Serie Architects)",
        desc: "Conecta mentalmente con Hayy Jameel en Jeddah mientras recorres sus galerías blancas, patios desérticos y el parque de esculturas frente al Creek."
      }
    ]
  },
  {
    id: "day-6",
    date: "31 Dic",
    weekday: "Jueves · Nochevieja",
    city: "Dubái",
    title: "Dubái Histórico por la mañana y Fin de Año estratégico",
    theme: "Vernáculo (Barajeel) + Zocos + Nochevieja",
    slots: [
      {
        id: "d6-1",
        time: "09:30",
        title: "Al Fahidi Historical Neighbourhood & XVA Gallery",
        desc: "Mañana tranquila entre torres de viento (barajeel), arquitectura de coral y galerías locales. Desayuno/brunch en Arabian Tea House."
      },
      {
        id: "d6-2",
        time: "12:00",
        title: "Cruce en Abra (1 AED) y Zocos de Especias y Oro en Deira",
        desc: "Cruza el Creek en barca tradicional y pasea por los mercados históricos antes de volver al hotel a prepararte."
      },
      {
        id: "d6-3",
        time: "16:00",
        title: "Posicionamiento temprano para Nochevieja",
        desc: "Importante: los cortes de tráfico empiezan a las 16:00. Muévete en Metro hacia tu zona elegida (Downtown, Creek Harbour, Bluewaters o cena reservada)."
      },
      {
        id: "d6-4",
        time: "00:00",
        title: "¡Feliz 2027! Fuegos artificiales y drones",
        desc: "Disfruta del espectáculo sin prisas; espera a que baje el pico de salida antes de volver al hotel."
      }
    ]
  },
  {
    id: "day-7",
    date: "1 Ene",
    weekday: "Viernes · Año Nuevo",
    city: "Dubái",
    title: "Expo City (Calatrava) y Safari en el Desierto al atardecer",
    theme: "Arquitectura Cinética + Dunas bajo las estrellas",
    slots: [
      {
        id: "d7-1",
        time: "10:30",
        title: "Expo City Dubai: Pabellón EAU (Calatrava), Terra y Al Wasl",
        desc: "Mañana relajada de Año Nuevo en Metro hasta Expo City para admirar las 28 alas móviles de Calatrava y la arquitectura bioclimática de Grimshaw."
      },
      {
        id: "d7-2",
        time: "14:30",
        title: "Safari por el Desierto de Dubái (4x4 o Heritage)",
        desc: "Recogida hacia las dunas rojizas, puesta de sol en el desierto, sandboarding y cena beduina bajo las estrellas. ¡Lleva chaqueta ligera!"
      }
    ]
  },
  {
    id: "day-8",
    date: "2 Ene",
    weekday: "Sábado",
    city: "Dubái",
    title: "Etihad Museum, Biblioteca MBR, One Za'abeel y despedida",
    theme: "Arquitectura Cívica + Diseño Contemporáneo",
    slots: [
      {
        id: "d8-1",
        time: "09:30",
        title: "Etihad Museum (Moriyama & Teshima) + Burj Al Arab / Palm",
        desc: "Descubre el pabellón curvo del Etihad Museum y acércate a la costa para ver el perfil del Burj Al Arab o The View at The Palm."
      },
      {
        id: "d8-2",
        time: "12:30",
        title: "Mohammed Bin Rashid Library + Dubai Design District (d3)",
        desc: "Visita la biblioteca en forma de rahla abierta y come en d3 entre tiendas de diseño y arquitectura contemporánea."
      },
      {
        id: "d8-3",
        time: "15:30",
        title: "One Za'abeel (The Link) y Dubai Frame",
        desc: "Última parada arquitectónica admirando el voladizo récord de Nikken Sekkei y el marco dorado de Fernando Donis antes de ir al aeropuerto."
      }
    ]
  }
];
