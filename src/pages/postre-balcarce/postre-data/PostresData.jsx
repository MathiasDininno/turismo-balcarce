const postres = [
  // 🔹 Confiterías / Postres / Alfajores
  {
    nombre: "Comoantes Confitería",
    direccion: "Av. Kelly 732",
    horarios: "Lunes 9-13:30hs, Martes a Jueves 9-13:30hs y 16-21hs, Viernes a Domingo 9-21hs",
    contacto: "Tel: 02266-422167",
    ig: "@comoantesbalcarce",
    categoria: "Confiterías / Postres / Alfajores"
  },
  {
    nombre: "Jockey Delicias Gourmet",
    direccion: "Calle 15 N°647 / Petit Av. 32 y 63",
    horarios: "Martes a Domingo 08 a 20hs",
    contacto: "WSP: 2266-637716",
    ig: "@jockeydelicias",
    categoria: "Confiterías / Postres / Alfajores"
  },
  {
    nombre: "El Edén Panadería",
    direccion: "Av. Centenario 1352",
    horarios: "Lunes a Domingo 6 a 22hs",
    contacto: "Tel: 02266-431275 / WSP: 2266-448376",
    ig: "@eledenpanificadora",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Herencia Panadería",
    direccion: "Av. del Valle 484",
    horarios: "Lunes a Lunes 7 a 21:30hs",
    ig: "@herenciapanaderia",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Sabores de la Sierra",
    direccion: "Av. G. Chaves esq. 3 N°251",
    horarios: "Martes a Domingo 6 a 20:15 hs",
    contacto: "Tel: 02266-432749",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Juan Bodega Pan y Postre",
    direccion: "Av. Favaloro N°968",
    horarios: "Lunes a Viernes 7:30-22hs, Sábados/Domingos y feriados 7:30-14 y 16-21hs",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Panadería y Confitería La Higiénica",
    direccion: "Av. G. Chaves N°384",
    horarios: "Todos los días 6 a 22hs",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "La Pérgola",
    direccion: "Calle 18 N°404",
    horarios: "Miércoles a Lunes 7 a 20hs",
    contacto: "Tel: 2266-479310",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "María Antonieta Patisserie",
    direccion: "Calle 16 N°528",
    horarios: "Martes a Sábados 9-12:30 / 16-20, Domingos 10-13 /16-20",
    contacto: "Tel: 2266-446981",
    ig: "@patisserie_mariantonieta",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Como en Casa - Repostería Artesanal",
    direccion: "Calle 28 N°841",
    horarios: "Lunes a Viernes 8-12 /16-20, Sábado 8:30-13, Domingo 10-13",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Confitería Alberghini",
    direccion: "Av. Kelly N°688",
    horarios: "Lunes a Lunes 8-12:30 / 15:30-21:30hs",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Tentaciones",
    direccion: "Calle 18 esquina 11",
    horarios: "Martes a Domingo 7:30-21:30 (Lunes feriado cerrado)",
    categoria: "Panaderías / Pastelerías"
  },
  {
    nombre: "Don Jota Café & Restó",
    direccion: "Cruce RN 226 y RP 55",
    horarios: "8:00 a 21:00hs",
    contacto: "Tel: 2266-417401",
    ig: "@donjotacafe",
    categoria: "Café / Restó"
  },
  {
    nombre: "Guolis - Alfajores",
    direccion: "RN 226 Km 62.7 / Av. Juan Kelly 741",
    contacto: "Tel: 2266-484182",
    ig: "@guolis FB: Alfajores Guolis",
    categoria: "Confiterías / Postres / Alfajores"
  },
  {
    nombre: "Eat Gluten Free - Postre Sin TACC",
    direccion: "Calle 28 N°1018",
    horarios: "Martes a Jueves 16:30-20:30, Sábados 10:30-13 y 16:30-20:30",
    contacto: "WSP: 2266-537357",
    categoria: "Confiterías / Postres / Alfajores"
  },
  {
    nombre: "El Cruce de Balcarce - Café y Sandwichería",
    direccion: "Cruce de rutas 55 y 226",
    ig: "@elcrucedebalcarce",
    horarios: "Lunes a Sábados 8:30hs, Domingos cerrado",
    categoria: "Café / Restó"
  },
  // 🔹 Productos Regionales / Artesanías
  {
    nombre: "Granja Tres - Quesos Artesanales",
    direccion: "Ruta 55 KM 63.100, Los Pinos",
    horarios: "Martes a Sábado 9-12:30 y 15-18hs, Feriados abierto",
    contacto: "Tel: 2266-442827",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Talabartería La Yunta",
    direccion: "Artículos regionales, cuchillería, cuero",
    horarios: "Lunes a Sábados 8-12 /15-20:30hs",
    contacto: "Tel: 2266-510140",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Cualquier Cosa - Bazar / Regalería",
    direccion: "Calle 17 casi 16",
    horarios: "Lunes a Sábados 9:30-12:30 /16:30-20:30",
    ig: "@cicualquiercosa",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "El Rastro - Artesanías / Regalería",
    direccion: "Calle 19 N°719",
    horarios: "Lunes a Sábados 9:30-14 y 16-21hs",
    ig: "@elrastroartesanias",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Chacinados Montenegro",
    direccion: "Calle 13 N°412",
    horarios: "Lunes a Sábados 9-13 y 17-20hs",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Biomas Almacén Agroecológico",
    direccion: "Calle 16 N°738",
    horarios: "Lunes 9-13, Martes a Viernes 9-13 /16-20, Sábados 9-13",
    ig: "@biomas.cooperativa",
    categoria: "Agroecológico / Orgánico"
  },
  {
    nombre: "Almacén 1984",
    direccion: "Av. Kelly N°844",
    horarios: "9-13:30 y 17-21:30hs",
    ig: "@almacen.1984",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Paraje 'Tres Esquinas' - Chacinados y Quesos",
    direccion: "Av. Centenario N°1390 e/45 y 47",
    contacto: "Tel: 2266-636315",
    horarios: "Lunes a Sábado 8-12:30 y 17-20hs",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Don Jota Café & Restó - Papas Gauchitas",
    direccion: "Cruce RN 226 y RP 55",
    contacto: "Tel: 2266-417401",
    ig: "@donjotacafe",
    horarios: "8-21hs",
    categoria: "Café / Restó"
  },
  {
    nombre: "Feria Agroecológica 4 Estaciones",
    direccion: "Calle 16 e/ Del Valle y 17",
    horarios: "Miércoles y Sábado 9-13hs",
    ig: "@feria4estaciones.balcarce",
    categoria: "Agroecológico / Orgánico"
  },
  {
    nombre: "Alfajores Guolis",
    direccion: "RN 226 Km 62.7 / Av. Juan Kelly 741",
    contacto: "Tel: 2266-484182",
    ig: "@guolis FB: Alfajores Guolis",
    categoria: "Confiterías / Postres / Alfajores"
  },
  {
    nombre: "Quesos La Vigilancia",
    horarios: "Familia productora ovina y quesera",
    contacto: "Tel: 2396-415637",
    ig: "@quesoslavigilancia",
    categoria: "Productos Regionales / Artesanías"
  },
  {
    nombre: "Pionero Mercado",
    direccion: "Calle 15 N°591",
    horarios: "WSP 2266-444553",
    categoria: "Productos Regionales / Artesanías"
  }
];

export default postres;