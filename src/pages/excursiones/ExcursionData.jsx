const excursiones = [
  // 🔹 TREKKING / SENDERISMO
  {
    nombre: "Movimiento Natural",
    descripcion: "Trekking, senderismo y salidas grupales en Sierra La Barrosa y La Brava.",
    contacto: "Cel: 2266-631133",
    ig: "@nancyenava",
    categoria: "Trekking / Senderismo"
  },
  {
    nombre: "Marcha Nórdica",
    descripcion: "Salidas con instructores calificados de la Escuela Argentina. Hasta 12 equipos disponibles.",
    contacto: "Cel: 2266-536349",
    ig: "marchanordicabalcarce",
    categoria: "Trekking / Senderismo"
  },
  {
    nombre: "Entrenamientos en Balcarce",
    descripcion: "Entrenamientos técnicos en sierra para Trail.",
    contacto: "Cel: 2266-475024",
    ig: "@entrenamientos_en_balcarce",
    categoria: "Trekking / Senderismo"
  },
  {
    nombre: "Grupo Hets – Trekking & Trailrunning",
    descripcion: "Salidas guiadas y entrenamientos en sierra.",
    contacto: "Cel: 2266-475026 / 475024",
    ig: "@grupohets_oficial",
    categoria: "Trekking / Senderismo"
  },
  {
    nombre: "Haciendo Senderos",
    descripcion: "Trekking guiado. FB: Haciendo Senderos",
    contacto: "Cel: 2266-536349 / 474871",
    ig: "@haciendosenderos",
    categoria: "Trekking / Senderismo"
  },

  // 🔹 CABALGATAS / EQUITACIÓN
  {
    nombre: "Cabalgatas La Barrosa",
    descripcion: "Cabalgatas guiadas de 1 a 3 hs, clases de equitación criolla, polo y pato.",
    contacto: "Cel: 2266-483244",
    ig: "@cabalgatas_labarrosa",
    categoria: "Cabalgatas / Equitación"
  },
  {
    nombre: "La María Polo",
    descripcion: "Club oficial de polo. Clases y cabalgatas.",
    contacto: "Cel: 2266-440793",
    ig: "@lamariapolo",
    categoria: "Cabalgatas / Equitación"
  },
  {
    nombre: "Hípico El Capricho - Estancia La Susana",
    descripcion: "Cabalgatas de 1 a 3 hs en Cerro Amarante. Picadas gourmet.",
    contacto: "Cel: 221-5770 148",
    ig: "@hipico_el_capricho",
    categoria: "Cabalgatas / Equitación"
  },

  // 🔹 BICICLETA / MTB
  {
    nombre: "Balcarce MTB y Trekking",
    descripcion: "Salidas grupales e individuales. Nivel profesional, salidas nocturnas, clases preparatorias.",
    contacto: "Cel: 2266-527659",
    ig: "raulcolella1969@gmail.com",
    categoria: "Bicicleta / MTB"
  },
  {
    nombre: "El Mordisco - Rental Bike",
    descripcion: "Alquiler de bicicletas MTB por día. Variedad de modelos.",
    contacto: "Cel: 2266-635990",
    ig: "@elmordiscorentalbike",
    categoria: "Bicicleta / MTB"
  },
  {
    nombre: "Balcarce con Bici",
    descripcion: "Disfrutá Balcarce en bici. Calle 19 entre 24 y 22.",
    contacto: "Tel: 2266-479702",
    ig: "FB: Balcarce con bici",
    categoria: "Bicicleta / MTB"
  },
  {
    nombre: "Biciturismo y caminatas en Balcarce",
    descripcion: "Alquiler de bicicletas MTB y salidas guiadas.",
    contacto: "Cel: 2266-471347",
    ig: "olivaresedgardo7@gmail.com",
    categoria: "Bicicleta / MTB"
  },

  // 🔹 MULTIAVENTURA / ESCALADA
  {
    nombre: "Creativa - Aventura Montaña",
    descripcion: "Multiaventura: trekking, escalada, rapel.",
    contacto: "WSP: +54 11 7368 9585",
    ig: "@creativa.now",
    categoria: "Multiaventura / Escalada"
  },
  {
    nombre: "Balclimb",
    descripcion: "Escuelita de escalada en roca Sierra La Barrosa. Bulder y palestra.",
    contacto: "Cel: 2266-418697",
    ig: "@balclimb",
    categoria: "Multiaventura / Escalada"
  },

  // 🔹 ACTIVIDADES EN LA LAGUNA
  {
    nombre: "Piedra Naranja",
    descripcion: "Trekking, kayak, parapente, MTB, pesca, navegación, escalada, tirolesa y más.",
    contacto: "Cel: 2266-550142",
    ig: "@piedranaranja",
    categoria: "Actividades en la Laguna"
  },
  {
    nombre: "Club de Pesca Balcarce",
    descripcion: "Pesca, alquiler de kayak y botes.",
    contacto: "WSP: 2266-483380",
    ig: "@clubdepescabalcarce",
    categoria: "Actividades en la Laguna"
  },
  {
    nombre: "Estancia San Pedro de La Vigilancia",
    descripcion: "Día de campo, trekking, MTB y miradores.",
    contacto: "Cel: 2266-484608",
    ig: "@sanpedrodelavigilancia",
    categoria: "Actividades en la Laguna"
  },
  {
    nombre: "Centro de Escalada - La Vigilancia",
    descripcion: "Escalada deportiva, trekking y camping.",
    contacto: "Cel: 223-4063258",
    ig: "@sierralavigilanciaok",
    categoria: "Actividades en la Laguna"
  },
  {
    nombre: "El Malón - Base de campamento",
    descripcion: "Trekking, yoga y fogones.",
    contacto: "Cel: 223-6826136",
    ig: "@elmalon.campamentos",
    categoria: "Actividades en la Laguna"
  },
  {
    nombre: "SUP La Brava",
    descripcion: "Stand Up Paddle en la laguna. Clases grupales y travesías.",
    contacto: "Cel: 2266-660793",
    ig: "@sup.labrava",
    categoria: "Actividades en la Laguna"
  },

  // 🔹 CULTURA / FOLCLORE / CENTROS
  {
    nombre: "Centro Cultural Salamone",
    descripcion: "Visitas guiadas a obras arquitectónicas. Grupos por reserva.",
    contacto: "centroculturalsalamonebalcarce@gmail.com",
    ig: "@centroculturalsalamonebalcarce",
    categoria: "Cultura / Folclore / Centros"
  },
  {
    nombre: "Clases Abiertas de Folclore",
    descripcion: "De lunes a jueves en Pulpería Carlos Máximo Cabrera, Cerro El Triunfo.",
    contacto: "Cel: 2266-660858",
    ig: "@pulperiacarlosmaximocabrera",
    categoria: "Cultura / Folclore / Centros"
  },

  // 🔹 OTROS
  {
    nombre: "Rancho Aparte - Agroecológico",
    descripcion: "Turismo rural: huerta orgánica, agroecología, caminatas y merienda criolla.",
    contacto: "Cel: 2266-536851",
    ig: "ranchoaparte.lospinos",
    categoria: "Otros"
  },
  {
    nombre: "Tiro Federal",
    descripcion: "Práctica de tiro y arquería. Consultar por horarios.",
    contacto: "Tel: 2266-479044",
    categoria: "Otros"
  },
  {
    nombre: "Parapente MDQ",
    descripcion: "Vuelos de bautismo con piloto licenciado. 20 años de experiencia.",
    contacto: "Cel: 223-4246653",
    ig: "@parapentemdq",
    categoria: "Otros"
  },
  {
    nombre: "Balcarce Golf",
    descripcion: "Cancha de 6 hoyos en un marco serrano único.",
    contacto: "WSP: 2266-416900",
    categoria: "Otros"
  }
];

export default excursiones;
