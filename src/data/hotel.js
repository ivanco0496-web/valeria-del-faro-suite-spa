// Mensaje que llega precargado al abrir WhatsApp: un campo por renglón para
// que el huésped complete sus datos al lado de cada uno.
const consultaWhatsapp = [
  "Hola, quiero consultar por una reserva en Valeria del Faro.",
  "",
  "Nombre y apellido: ",
  "Email: ",
  "Cantidad de personas: ",
  "Fecha de ingreso: ",
  "Fecha de salida: ",
  "Mensaje: ",
].join("\n");

// En la computadora (mouse, sin pantalla táctil) se abre WhatsApp Web directo:
// la app de escritorio de Windows junta los renglones del mensaje en uno solo.
// En el celular se usa api.whatsapp.com, que abre la app con los renglones.
const esComputadora =
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const whatsappBase = esComputadora
  ? "https://web.whatsapp.com/send"
  : "https://api.whatsapp.com/send";

const consultaWhatsappHref = `${whatsappBase}?phone=5491136422333&text=${encodeURIComponent(consultaWhatsapp)}`;

const bicisWhatsapp = [
  "Hola, soy huésped de Valeria del Faro y quiero consultar por el alquiler de bicis.",
  "",
  "Nombre y apellido: ",
  "Habitación o fecha de ingreso: ",
  "Día: ",
  "Horario: ",
  "Cantidad de bicis: ",
  "Tiempo (1 hora, medio día, día o semana): ",
].join("\n");

export const hotel = {
  name: "Valeria del Faro",
  descriptor: "Suite & Spa",
  fullName: "Valeria del Faro Suite & Spa",
  location: "Valeria del Mar, Buenos Aires, Argentina",
  address: "Corbeta Cefiro 42, Valeria del Mar, Provincia de Buenos Aires, Argentina",
  addressShort: "Corbeta Cefiro 42, Valeria del Mar",
  phone: "+54 2254 51 3191",
  phoneHref: "tel:+542254513191",
  // Dirección del dominio del hotel. Cloudflare Email Routing la reenvía al
  // Gmail del hotel (valeriadelfarohotel@gmail.com), donde se lee y responde.
  email: "contacto@valeriadelfaro.com.ar",
  emailHref: "mailto:contacto@valeriadelfaro.com.ar",
  website: "https://www.valeriadelfaro.com.ar/",
  // El mapa busca al hotel por su nombre en Google Maps: buscando solo la
  // dirección, Google marcaba la calle y no mostraba el hotel.
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Hotel%20Valeria%20Del%20Faro%20Suite%20%26%20SPA%20Valeria%20del%20Mar",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Hotel%20Valeria%20Del%20Faro%20Suite%20%26%20SPA%20Valeria%20del%20Mar&output=embed",
  whatsappHref: consultaWhatsappHref,
  // Botones "Reservar": desde el 20/11/2026 llevan a la consulta por WhatsApp
  // (mismo link que whatsappHref). El motor de reservas online de Venice era
  // https://booking.venicepms.com/vdf109/resonline/ por si hay que volver.
  bookingHref: consultaWhatsappHref,
  instagram: "https://www.instagram.com/hotelvaleriadelfaro/",
  youtube: "https://www.youtube.com/@ValeriaDelFaroSuiteSpa",
  concept:
    "Un hotel familiar pensado para descansar, relajarse y vivir la costa con una experiencia de spa.",
  history:
    "Somos una empresa familiar. Empezamos este proyecto en 2013, enamorados de este lugar, y en 2024 pudimos darle forma a este sueño con mucho trabajo y empuje.",
  promise: "A solo 30 pasos de la playa",
  // Cada habitación tiene su propio equipo de Wi-Fi (el disco del techo).
  wifi: {
    title: "Wi‑Fi propio en la habitación",
    text: "Cada habitación tiene su propio equipo de Wi‑Fi: no compartís la señal con el resto del hotel.",
  },
  valuePoints: [
    "A solo 30 pasos de la playa",
    "Acceso por rampa a la playa",
    "Estacionamiento propio, cubierto y descubierto",
  ],
  distances: [
    { place: "Centro comercial de Valeria", distance: "6 cuadras" },
    { place: "Cariló", distance: "3 km" },
    { place: "Pinamar", distance: "5 km" },
  ],
  rooms: [
    {
      slug: "matrimonial",
      path: "/servicios/habitaciones/matrimonial",
      name: "Matrimonial",
      meta: "36 m² · King · Vista al frente",
      orientation: "Al frente",
      capacity: "2 huéspedes · las cuádruples, hasta 4",
      tally: { value: "10", label: "matrimoniales", detail: "Cama King · al frente" },
      count: "10 habitaciones matrimoniales",
      youtubeId: "822ehOE3uj4",
      // Videos y fotos propios, cortados de las filmaciones del hotel.
      heroVideo: "matrimonial-hero",
      clips: [
        { label: "Ambiente", text: "Luz natural y ventanal al frente.", video: "matrimonial-ambiente", photo: "matrimonial-ambiente" },
        { label: "Dormitorio", text: "Cama King con blanquería del hotel.", video: "matrimonial-dormitorio", photo: "matrimonial-dormitorio" },
        { label: "Balcón", text: "Médanos y mar desde el balcón.", video: "matrimonial-balcon", photo: "matrimonial-balcon" },
        { label: "Vista al mar", text: "La costa desde la ventana.", video: "matrimonial-vista", photo: "matrimonial-vista" },
        { label: "Baño", text: "Baño completo con ducha.", video: "matrimonial-bano", photo: "matrimonial-bano" },
        { label: "Detalles", text: "Lámparas de lectura y toallas bordadas.", video: "matrimonial-detalles", photo: "matrimonial-detalle" },
      ],
      photos: [
        { name: "matrimonial-galeria-1", caption: "Cama y ventanal al frente" },
        { name: "matrimonial-galeria-2", caption: "Bacha, pava eléctrica y frigobar" },
        { name: "matrimonial-galeria-4", caption: "Cortina divisoria y mesa" },
        { name: "matrimonial-galeria-3", caption: "Amenities en la ducha" },
      ],
      // Galería de la página: fotos de la habitación que mandó la dueña por
      // WhatsApp (20/11/2026), en src/assets/gallery. "size" es feature, tall o
      // wide; "focus" es qué franja vertical de la foto (en %) se ve en el mosaico.
      gallery: [
        { id: "estar-mesa", caption: "Estar y mesa con sillas frente al ventanal", size: "feature", focus: 52 },
        { id: "cama-king-roja", caption: "Dormitorio con cama King", focus: 72 },
        { id: "mesada-bacha", caption: "Mesada con bacha, pava eléctrica y frigobar", focus: 60 },
        { id: "cama-king-lila", caption: "Cama King con lámparas de lectura", focus: 70 },
        { id: "sofa-cama-tv", caption: "Sofá cama y TV, en las cuádruples", focus: 52 },
        { id: "cortina-divisoria", caption: "Cortina divisoria entre el dormitorio y el estar", focus: 64 },
        { id: "mesa-mesada", caption: "Mesa con sillas, mesada y TV", focus: 52 },
        { id: "mesada-barra", caption: "Mesada y mesa con sillas junto al ventanal", focus: 48 },
        { id: "mesa-ventanal", caption: "Mesa junto al ventanal", focus: 55 },
        { id: "dormitorio-mesa", caption: "Dormitorio, entrada y mesa con sillas", focus: 60 },
        { id: "cama-ventana-roja", caption: "Cama y mesa junto a la ventana", focus: 62 },
      ],
      description:
        "Habitaciones con cama King y vista al frente. Ocho, ubicadas en el primer y segundo piso, son cuádruples e incluyen un sofá cama con carrito.",
      details: [
        "36 m²",
        "Cama King de 1,80 × 2,00 m",
        "Dos equipos de aire acondicionado",
        "Smart TV de 50 pulgadas",
        "Wi‑Fi propio: equipo dedicado en la habitación",
        "Frigobar",
        "Caja de seguridad",
        "Secador de pelo",
      ],
    },
    {
      slug: "doble",
      path: "/servicios/habitaciones/doble",
      name: "Doble",
      meta: "36 m² · Dos sommieres · Convertible a King",
      orientation: "Contrafrente",
      capacity: "2 huéspedes",
      seaView: {
        label: "Vista al mar según disponibilidad",
        text: "Solo algunas habitaciones dobles tienen vista al mar. No se garantiza al reservar: se asigna según disponibilidad. Consultanos antes de confirmar.",
      },
      tally: { value: "6", label: "dobles", detail: "Dos camas · contrafrente" },
      count: "6 habitaciones de dos camas individuales",
      youtubeId: "ye1ZfmH5NIY",
      heroVideo: "doble-hero",
      clips: [
        { label: "Dormitorio", text: "Dos camas sommier individuales.", video: "doble-dormitorio", photo: "doble-dormitorio" },
        { label: "Dos camas", text: "Se pueden unir para formar una King, junto a la ventana esquinera.", video: "doble-camas", photo: "doble-camas" },
        { label: "Baño", text: "Baño completo con ducha.", video: "doble-bano", photo: "doble-bano" },
        { label: "Detalles", text: "Amenities y toallas del hotel.", video: "doble-detalles", photo: "doble-detalle" },
        { label: "Habitación adaptada", text: "Una del primer piso, con barrales y ducha accesible.", video: "doble-adaptada", photo: "doble-adaptada" },
      ],
      photos: [
        { name: "doble-galeria-2", caption: "Ventana esquinera, en las dobles con vista al mar" },
        { name: "doble-galeria-1", caption: "Estar con TV" },
        { name: "doble-galeria-3", caption: "Baño completo" },
        { name: "doble-galeria-4", caption: "Baño de la habitación adaptada" },
      ],
      // Fotos y recorridos en video que mandó la dueña por WhatsApp (20/11/2026).
      gallery: [
        { id: "esquina-sillones", caption: "Ventana esquinera con sillones y mesa", size: "feature", focus: 56 },
        {
          id: "recorrido-doble-1",
          video: "recorrido-doble-1",
          duration: "0:33",
          caption: "Recorrido en video",
          text: "La habitación de punta a punta: placard, mesada con bacha, cama y ventana esquinera.",
        },
        {
          id: "recorrido-doble-2",
          video: "recorrido-doble-2",
          duration: "0:47",
          caption: "Segundo recorrido en video",
          text: "Otro recorrido por la habitación, hasta el baño.",
        },
        { id: "cama-dos-bases", caption: "Dormitorio con los dos sommieres unidos en una King", focus: 70 },
        { id: "cama-blanqueria", caption: "Detalle de la cama", focus: 70 },
        { id: "estar-tv", caption: "Estar con TV y portavalijas", focus: 42 },
        { id: "mesada-doble", caption: "Mesada con bacha, pava eléctrica y frigobar", focus: 46 },
        { id: "dos-camas-lila", caption: "Dos camas individuales", focus: 70 },
        { id: "camas-sillon-mesa", caption: "Camas, sillón y mesa de vidrio", focus: 55 },
        { id: "esquina-lila", caption: "Ventana esquinera con mesa y sillones", focus: 58 },
        { id: "estar-tv-lila", caption: "Estar con TV y sillones", focus: 55 },
        { id: "placard", caption: "Placard con estantes y perchas", focus: 45 },
        { id: "caja-seguridad", caption: "Caja de seguridad en el placard", focus: 62 },
        { id: "bano-mesada", caption: "Baño: mesada, inodoro y bidet", focus: 70 },
        { id: "ducha", caption: "Baño completo con ducha", focus: 40 },
      ],
      description:
        "Ubicadas en el contrafrente, con dos camas individuales sommier que pueden unirse para formar una cama matrimonial King.",
      details: [
        "36 m²",
        "Dos sommieres de 0,90 × 2,00 m, que unidos forman una King de 1,80 × 2,00 m",
        "Aire acondicionado",
        "Smart TV de 50 pulgadas",
        "Wi‑Fi propio: equipo dedicado en la habitación",
        "Frigobar",
        "Caja de seguridad",
        "Secador de pelo",
      ],
      note:
        "Una habitación del primer piso está adaptada para personas con movilidad reducida.",
    },
    {
      slug: "presidencial",
      path: "/servicios/habitaciones/presidencial",
      name: "Suite Presidencial",
      meta: "Vista directa al mar · 4.º piso · Hasta 4 huéspedes",
      orientation: "Vista directa al mar",
      capacity: "Hasta 4 huéspedes",
      scarce: true,
      tally: { value: "1", label: "suite", detail: "Única con vista directa al mar" },
      count: "Acceso privado mediante ascensor",
      youtubeId: "GkKurmulalE",
      heroVideo: "suite-hero",
      clips: [
        { label: "Dormitorio", text: "Cama King bajo las claraboyas.", video: "suite-dormitorio", photo: "suite-dormitorio" },
        { label: "Área de estar", text: "Dos sillones y mesa ratona.", video: "suite-estar", photo: "suite-estar" },
        { label: "Claraboyas", text: "Cielo abierto sobre la suite.", video: "suite-claraboyas", photo: "suite-claraboya" },
        { label: "Ducha escocesa", text: "Baño con ducha escocesa.", video: "suite-ducha", photo: "suite-ducha" },
        { label: "Vestidor", text: "Vestidor con percheros.", video: "suite-vestidor", photo: "suite-detalle" },
        { label: "Baño", text: "Doble bacha bajo la claraboya.", video: "suite-bano", photo: "suite-bano" },
      ],
      photos: [
        { name: "suite-panoramica", caption: "La suite completa" },
        { name: "suite-galeria-1", caption: "Estar y comedor" },
        { name: "suite-galeria-4", caption: "Office bajo la claraboya" },
        { name: "suite-galeria-2", caption: "Baño de la suite" },
      ],
      // La suite todavía no tiene fotos nuevas: se arma con las que ya había.
      gallery: [
        { name: "suite-panoramica", caption: "La suite completa", size: "feature", focus: 50 },
        { name: "suite-claraboya", caption: "Cielo abierto sobre la suite", focus: 50 },
        { name: "suite-bano", caption: "Doble bacha bajo la claraboya", focus: 50 },
        { name: "suite-galeria-1", caption: "Estar y comedor", size: "wide", focus: 50 },
        { name: "suite-galeria-4", caption: "Office bajo la claraboya", size: "wide", focus: 50 },
        { name: "suite-dormitorio", caption: "Cama King bajo las claraboyas", size: "wide", focus: 55 },
        { name: "suite-ducha", caption: "Baño con ducha escocesa", size: "wide", focus: 50 },
      ],
      description:
        "Una suite exclusiva con vista directa al mar, cama King, área de estar con dos sillones, mesa ratona y sofá cama con carrito.",
      details: [
        "Cama King de 1,80 × 2,00 m y sofá cama con carrito",
        "Área de estar con dos sillones y mesa ratona",
        "Wi‑Fi propio: equipo dedicado en la habitación",
        "Aire acondicionado",
        "Frigobar",
        "Caja de seguridad",
        "Vestidor",
        "Ducha escocesa",
        "Secador de pelo",
      ],
      featured: true,
    },
  ],
  spaYoutubeId: "qIvASln30qI",
  // Pool and sauna shots inside the "Servicios" video (horizontal).
  spaVideoReel: [[14, 17], [20, 24]],
  // Vertical "Circuito Spa Pareja" short: one fragment per spa space.
  spaCircuitYoutubeId: "qrTuEjDr19k",
  spaMoments: [
    { label: "Piscina de hidromasaje", text: "Climatizada y cubierta, bajo galería de vidrio.", start: 30, end: 36 },
    { label: "Cascada", text: "Hidromasajes en las paredes de la piscina.", start: 39, end: 45 },
    { label: "Sauna seco", text: "Sauna seco revestido en madera.", start: 12, end: 18 },
    { label: "Sauna húmedo", text: "Vapor para completar el circuito.", start: 21, end: 27 },
    { label: "Batas y vestuarios", text: "Vestuarios con duchas, batas y toallones.", start: 6, end: 10 },
  ],
  pools: [
    {
      name: "Piscina de hidromasaje",
      meta: "Climatizada · cubierta",
      description:
        "La pileta más grande del circuito, bajo una galería de vidrio con hidromasajes en las paredes. Disponible todo el año.",
    },
    {
      name: "Piscina de agua fría",
      meta: "Cubierta",
      description:
        "Un tramo de agua fría para completar el contraste después del sauna o el hidromasaje.",
    },
    {
      name: "Piscina exterior",
      meta: "Una sola · templada · temporada alta",
      description:
        "Es la única piscina exterior del hotel: de agua templada y abierta solo durante la temporada alta de verano.",
    },
  ],
  accessibleRoomYoutubeId: "ajfkw0uQh3s",
  spa: [
    "Piscina de hidromasaje climatizada y cubierta",
    "Piscina de agua fría cubierta",
    "Sauna seco",
    "Sauna húmedo",
    "Vestuarios con duchas, batas y toallones",
    "Una piscina exterior templada, solo en temporada alta",
  ],
  breakfast: {
    time: "08:30 a 10:30 hs",
    place: "Planta Baja",
    items: [
      "Café con leche o té",
      "Tostadas y medialunas",
      "Tostados de arroz",
      "Mermelada, queso crema y manteca",
      "Galletitas caseras y cereales",
      "Jugo de naranja",
      "Yogur de frutilla y vainilla",
      "Huevos revueltos",
    ],
  },
  services: [
    "Wi‑Fi propio en cada habitación, con su propio equipo",
    "Wi‑Fi en lobby y áreas comunes",
    "Frigobar, pava eléctrica y caja de seguridad codificada",
    "TV Android de 50 pulgadas en habitaciones",
    "TV Android de 70 pulgadas en lobby",
    "Estacionamiento propio, cubierto y descubierto",
    "Acceso por rampa a la playa",
    "Espacio cardio protegido",
    "Red de incendio en todo el edificio",
    "Gimnasio",
    "Bar junto a la piscina",
  ],
  // Reglas de la casa. Las tres primeras son condiciones firmes y se
  // repiten en el inicio, en habitaciones y en contacto.
  policies: [
    {
      title: "Solo mayores de 12 años",
      text: "El hotel hospeda únicamente a huéspedes mayores de 12 años. No es una preferencia: no se alojan menores de esa edad. La reserva debe hacerla un huésped mayor de 18.",
      firm: true,
    },
    {
      title: "No se aceptan mascotas",
      text: "El hotel no recibe mascotas de ningún tipo ni tamaño, en ninguna habitación ni en áreas comunes.",
      firm: true,
    },
    {
      title: "Capacidad máxima por habitación",
      text: "La cantidad de personas por habitación no se negocia: se reserva por la capacidad máxima de cada habitación y no se admiten huéspedes adicionales.",
      firm: true,
    },
    {
      title: "Check‑in / Check‑out",
      text: "Entrada de 15:00 a 18:00 hs. Salida de 8:00 a 11:00 hs.",
    },
    {
      title: "Acceso al spa",
      text: "El circuito de spa está reservado a huéspedes mayores de 18 años.",
    },
  ],
  // Puntajes de cada plataforma, con Google primero. Cifras vistas el 2026-11-25.
  // Booking.com y Hoteles.com van sin link: la visita que trae la web (y Google
  // Ads) no se manda a reservar por una OTA con comisión.
  ratings: [
    {
      source: "Google",
      score: "5,0",
      label: "Excelente",
      count: 140,
      url: "https://www.google.com/maps/search/?api=1&query=Hotel%20Valeria%20Del%20Faro%20Suite%20%26%20SPA%20Valeria%20del%20Mar",
    },
    {
      source: "Tripadvisor",
      score: "5,0",
      label: "Excelente",
      count: 3,
      url: "https://www.tripadvisor.com.ar/Hotel_Review-g312763-d28031889-Reviews-Hotel_Valeria_Del_Faro_Suite_Spa-Valeria_del_Mar_Province_of_Buenos_Aires_Central_Arg.html",
    },
    {
      source: "Hoteles.com",
      score: "9,4",
      label: "Excepcional",
      count: 14,
    },
    {
      source: "Booking.com",
      score: "9,3",
      label: "Fantástico",
      count: 14,
    },
  ],
  // Reseñas del "reel" de la portada (GuestReel). Primero las de Google, las
  // mejor puntuadas, y después las de las otras plataformas. Booking.com queda
  // afuera a propósito.
  // Van con las palabras de cada huésped: solo se sacaron emojis, espacios de más
  // y signos repetidos ("!!!" pasa a "!"). Los fragmentos cortan siempre al final
  // de una oración y nunca en el medio. Autor: nombre y la inicial del apellido.
  // `scene` es la foto de fondo (ver SCENES en GuestReel.jsx).
  reviews: [
    {
      source: "Google",
      author: "Silvia V.",
      quote:
        "Una experiencia excelente de principio a fin. La hospitalidad fue maravillosa y la atención de los dueños realmente personalizada. Cristina y Alberto son dos anfitriones impecables, atentos a cada detalle y con una calidez que te hace sentir como en casa.",
      scene: "piscina-atardecer",
    },
    {
      source: "Google",
      author: "Maria Jose M.",
      quote:
        "La habitación que nos tocó, hermosa. La ropa de cama, almohadas y colchón: era dormir en una nube.",
      scene: "dormitorio",
    },
    {
      source: "Google",
      author: "Mirta D.",
      quote:
        "La verdad que es un lugar maravilloso desde que ingresas. Alberto y Cristina te hacen sentir como si fuera tu casa. El equipo que los acompaña impecable. No alcanzan los sinónimos para expresar todo lo lindo de este lugar. Todo es como está publicado, están en todos los detalles. Nuestro agradecimiento.",
      scene: "recepcion",
    },
    {
      source: "Google",
      author: "Silvina O.",
      quote: "Limpieza de 10! La pileta climatizada hermosa! Absolutamente recomendable! Volveremos!",
      scene: "piscina-cubierta",
    },
    {
      source: "Google",
      author: "Pedro T.",
      quote:
        "Excelente estadía en Hotel Valeria del Faro. Nos sentimos muy cómodos desde que llegamos. Las suites son modernas, amplias y muy confortables, ideales para descansar. Se nota el esfuerzo y la dedicación de los dueños. Alberto y Cristina tuvieron una atención excelente con nosotros, siempre predispuestos y muy amables.",
      scene: "suite",
    },
    {
      source: "Google",
      author: "Micaela P.",
      quote:
        "Todo espectacular! Súper recomendable! La verdad quedamos encantados! Cris y Alberto unos genios, súper atentos a cada detalle! Nos sentimos como en casa!",
      scene: "suite-dormitorio",
    },
    {
      source: "Google",
      author: "Mariano P.",
      quote:
        "Excelente atención. Muy lindo el hotel. Las instalaciones en excelente estado. Muy amable el trato de los dueños con nosotros y el resto de los pasajeros. Pasamos casi una semana en el hotel y todo perfecto. Realmente está a pasos de la playa.",
      scene: "balcon",
    },
    {
      source: "Google",
      author: "Isadora T.",
      quote: "Hermoso hotel. A pasos de la playa y cerca del centro de Valeria. Muy bueno el desayuno.",
      scene: "desayuno",
    },
    {
      source: "Tripadvisor",
      author: "Soledad J.",
      place: "Buenos Aires, Argentina",
      quote:
        "Atendido por sus dueños, calidad humana, serviciales, te hacen sentir familia y están siempre bien predispuestos. Un mil de puntaje.",
      scene: "vista-mar",
    },
    {
      source: "Tripadvisor",
      author: "Huésped",
      place: "Florida, Argentina",
      quote:
        "Todo muy limpio y ordenado. La pileta muy buena para relajarse. El desayuno muy rico. Lo más importante es la gente que presta un servicio de gran calidad humana.",
      scene: "salon-desayuno",
    },
    {
      source: "Tripadvisor",
      author: "Miguel B.",
      // Tripadvisor la muestra traducida del inglés; es esa traducción.
      translated: "inglés",
      quote:
        "Tuvimos una estancia muy agradable en el hotel. Los propietarios son muy amables y serviciales, nos sentimos como en casa.",
      scene: "fachada",
    },
  ],
  accessibility: [
    "Ascensor con puerta de 117 cm de ancho",
    "Estacionamiento con lugar reservado para personas con discapacidad",
    "Rampa en la entrada principal y en el acceso a la playa",
    "Baño público y piscina con acceso para silla de ruedas",
    "Alarmas visuales en los pasillos",
    "Habitación del primer piso adaptada para movilidad reducida",
  ],
  nearby: {
    restaurants: [
      { name: "Tamarisco", distance: "20 m" },
      { name: "Tío Enrique", distance: "450 m" },
      { name: "Il Comendatore Benito Duante", distance: "700 m" },
    ],
    beaches: [
      { name: "Playa Valeria del Mar", distance: "0,1 km · 1 min a pie" },
      { name: "Playa Cariló", distance: "1 km · 11 min a pie" },
      { name: "Playa Pinamar", distance: "5,3 km · 10 min en auto" },
    ],
  },
  spaRitual: {
    duration: "60 a 90 minutos",
    rounds: [
      {
        title: "Ronda 1 — Preparación",
        steps: [
          "Ducha tibia (2 min)",
          "Sauna seco finlandés (8 a 10 min)",
          "Piscina de agua fría (30 seg a 1 min)",
          "Descanso (5 min)",
        ],
      },
      {
        title: "Ronda 2 — Limpieza profunda",
        steps: [
          "Sauna húmedo / hammam (8 a 10 min)",
          "Piscina de agua fría (30 seg a 1 min)",
          "Piscina con hidromasaje (10 a 15 min)",
          "Descanso (5 min)",
        ],
      },
      {
        title: "Ronda 3 — Opcional",
        steps: [
          "Repetir sauna seco o húmedo, solo recomendado sin afecciones cardíacas ni presión alta",
        ],
      },
    ],
    healthNote:
      "Se recomienda a huéspedes con fiebre, presión arterial no controlada, embarazo o problemas cardíacos consultar a su médico antes de usar el spa. Se aconseja hidratarse antes, durante y después, y no ingresar con el estómago completamente lleno o vacío.",
  },
  activities: [
    "Cabalgatas al amanecer en la playa",
    "Excursión al Faro Querandí",
    "Alquiler de cuatriciclos por la playa",
    "Bicicletas y caminatas por Pinamar y Ostende",
    "Tirolesa, paintball, arco y flecha y mini cuatriciclos",
    "Cine, teatro y actividades culturales",
  ],
  // Alquiler de bicicletas. Contenido de las placas que mandó Ivan (WhatsApp,
  // 4/12/2026). Disponibles desde el martes 15 de diciembre: hasta ese día la web muestra
  // la cuenta regresiva y después "ya disponibles". Para apagar todo lo de las
  // bicis, poner enabled en false.
  bikes: {
    enabled: true,
    availableFrom: "2026-12-15T00:00:00-03:00",
    dateLabel: "martes 15 de diciembre",
    shortDate: "15 de diciembre",
    title: ["Tu bici te espera", "en Valeria del Faro."],
    // El alquiler es solo para quienes se hospedan (confirmado el 5/12/2026).
    audience: "Solo para huéspedes",
    lead: "Un servicio exclusivo para quienes se hospedan con nosotros. Alquilala en el hotel y salí a recorrer la costa a tu ritmo.",
    specs: ["R29", "Cuadro de aluminio", "Shimano 21 velocidades", "Frenos a disco", "Suspensión"],
    includes: "Casco y candado incluidos",
    whatsappHref: `${whatsappBase}?phone=5491136422333&text=${encodeURIComponent(bicisWhatsapp)}`,
    prices: [
      { label: "1 hora", price: "$12.000" },
      { label: "Medio día", price: "$28.000" },
      { label: "Día", price: "$45.000" },
      { label: "Semana", price: "$200.000" },
    ],
    steps: [
      { title: "Elegís", text: "la bici" },
      { title: "Pagás", text: "con QR" },
      { title: "Retirás", text: "con tu DNI" },
      { title: "Devolvés", text: "la bici" },
    ],
    routine: {
      title: "No cortes tu rutina.",
      text: "Si en casa pedaleás o hacés actividad, en vacaciones también podés: una hora cada mañana o cada tarde, entre el bosque y el mar.",
      moments: [
        { when: "A la mañana", how: "con la fresca" },
        { when: "A la tarde", how: "con la luz dorada" },
      ],
    },
    // Recorridos desde el hotel. `id` define el dibujo en el mapa (Bikes.jsx).
    routes: [
      {
        id: "carilo",
        place: "Cariló",
        tag: "En pareja",
        title: ["Cariló, de a dos,", "entre los pinos."],
        km: "3,2 km",
        time: "15–20 min",
        text: "Pedaleá por el bosque hasta el centro comercial de Cariló. Desde ahí, el circuito “Corazón histórico” (4,3 km): la capilla del Gran Cristo, la antigua proveeduría y la Av. Constancia.",
        tip: "Calles de arena entre pinos: ritmo tranquilo, sin apuro.",
      },
      {
        id: "ostende",
        place: "Ostende",
        tag: "En familia",
        title: ["Ostende y su", "historia junto al mar."],
        km: "2 km",
        time: "10–15 min",
        text: "El Viejo Hotel Ostende (1913), donde paró Saint-Exupéry, las ruinas de la Rambla de los Belgas y La Elenita, la casita de veraneo de Frondizi. Circuito Histórico: 3,2 km.",
        tip: "Calles tranquilas de barrio, cerca de la costa.",
      },
      {
        id: "golf",
        place: "Golf de Pinamar",
        tab: "El Golf",
        tag: "Deportivo",
        title: ["Lomas y bajadas", "en el Golf de Pinamar."],
        km: "6 km",
        time: "25–30 min",
        text: "Llegá al inicio del “Paseo por el Golf” (Av. Bunge y Marco Polo) y sumá sus 8,7 km de lomas y bajadas, entre esculturas y la cancha de golf. Ida y vuelta, más de 20 km.",
        tip: "Último tramo por Av. del Libertador y Av. Constitución, con tránsito: andá con precaución.",
        caution: true,
      },
    ],
  },
  promotion: {
    // Para apagarla, poner enabled en false. Textos editables acá.
    // Apagada el 18/11/2026: la promo 3x2 / 5x4 no está vigente.
    enabled: false,
    title: "Promoción especial",
    lines: ["Reservá 3 noches y pagás 2.", "Quedate 5 noches y pagás 4."],
    note: "Consultá vigencia y disponibilidad por WhatsApp.",
  },
};
