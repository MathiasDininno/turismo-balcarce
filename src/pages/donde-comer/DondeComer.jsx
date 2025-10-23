import React, { useState } from "react";
import "./DondeComer.css";
import BotonAtras from "../../components/BotonAtras";

const data = {
  cafes: [
    {
      nombre: "El Cóndor Café y Restó",
      direccion: "Calle 17 N° 576",
      telefono: "2266578102",
      IG: "@elcondorbalcarce",
      horarios: "Lunes a jue 8 a 22:30h, Viernes y sábados 8 a 24h, Domingo 8:30 a 22:30h"
    },
    {
      nombre: "Brooklyn Café",
      direccion: "Calle 18 N° 771",
      WSP: "2266-418657",
      IG: "@brooklyncafe.bce",
      FB: "Brooklyn Café",
      direccionSecundaria: "Av. Gonzáles Chaves N°487",
      WSP2: "2266-614608",
      horarios: "Abierto de 8:00 a 12:30 y de 16 a 20hs",
      SinTACC: true
    },
    {
      nombre: "Guolis - Tienda y Café",
      direccion: "RN 226 Km 62.7",
      telefono: "2266-484182",
      IG: "@guolis",
      FB: "Alfajores Guolis",
      horarios: "Abierto de 8 a 20hs"
    },
    {
      nombre: "Don Jota Café & Restó",
      direccion: "Cruce RN 226 Y RP 55",
      telefono: "2266-417401",
      IG: "@donjotacafe",
      TakeAway: true,
      horarios: "Abierto de 8:00 a 21:00hs",
      SinTACC: true,
      PetFriendly: true
    },
    {
      nombre: "Sigue la Arepa",
      direccion: "Calle 32 N°634",
      DeliveryTakeAway: true,
      horarios: "Mie a Lun 20 a 22:30hs",
      WSP: "2266-632897",
      IG: "@siguelarepa"
    },
    {
      nombre: "Punto Bar - “Pampita” Restaurante y Café",
      direccion: "Calle 20 N°667",
      telefono: "2266 542747",
      horarios: "Todos los días de 8am a 2am",
      IG: "@puntobarok",
      SinTACC: true,
      PetFriendly: true
    },
    {
      nombre: "Brothers Café y Restó",
      direccion: "Calle 21 N° 591",
      WSP: "2266-446209",
      IG: "@brothers_caferesto",
      opcionesVegetarianas: true,
      horarios: "8:00 a 22hs",
      SinTACC: true,
      PetFriendly: true
    },
    {
      nombre: "Mokka-Café Boutique",
      direccion: "Calle 21 Nº709",
      telefono: "02266-471675",
      IG: "@mokka.cafeboutique",
      horarios: "8 a 13 – 16 a 20",
      TakeAway: true,
      domingosCerrado: true,
      SinTACC: true
    },
    {
      nombre: "Abruzzo-Café Expreso",
      direccion: "Calle 17 Nº622",
      telefono: "2266-527659",
      horarios: "Todos los días de 7 a 20hs",
      IG: "@abruzzocafebar"
    },
    {
      nombre: "Café Restobar de la Plaza",
      direccion: "Calle 17 N°652",
      telefono: "2266-534842 / 02266-432291",
      FB: "Café de la Plaza Balcarce",
      horarios: "Todos los días de 8 a 22hs"
    },
    {
      nombre: "Fitzcarraldo-Café y Restó",
      direccion: "Av. Gonzáles Chaves Nº533",
      telefono: "2266-671311",
      IG: "@cafefitzcarraldo",
      horarios: "Todos los días desde 7:30hs a 03:00 hs",
      SinTACC: true,
      PetFriendly: true
    },
    {
      nombre: "La Estación – Coffee Shop",
      direccion: "Av. Gonzáles Cháves Nº 540",
      telefono: "2266-612601",
      IG: "@laestacion.coffeeshop",
      TakeAway: true,
      horarios: "8:00 a 24:00hs",
      SinTACC: true
    },
    {
      nombre: "María Antonieta Patisserie",
      direccion: "Calle 16 N°528",
      telefono: "2266-446981",
      IG: "@patisserie_mariantonieta",
      horarios: "Martes a Sábados 9 a 12:30hs- 16 a 20hs. Domingos 10 a 13hs- 16 a 20hs",
      SinTACC: true
    },
    {
      nombre: "Nero Café y Tienda",
      direccion: "Calle 32 y 63",
      horarios: "Martes a Sábados 8 a 21h -Domingos 9am - Lunes cerrado",
      TakeAway: true,
      IG: "@nero.cafeytienda",
      SinTACC: true,
      PetFriendly: true
    },
    {
      nombre: "Chronos",
      direccion: "Av. Kelly N°671",
      telefono: "2266-416911",
      horarios: "Abierto 8 a 24hs",
      IG: "@chronos_coffee",
      FB: "Chronos Coffee"
    },
    {
      nombre: "Entre Chamos",
      direccion: "Calle 15 N°605",
      horarios: "16:30 a 23:30h. Lunes cerrado",
      WSP: "2266-494988",
      Delivery: true,
      IG: "entrechamos.bce"
    },
    {
      nombre: "Imperio Café",
      direccion: "Calle 21 nº774",
      WSP: "2266-489452",
      horarios: "Lunes a Sábado de 7 a 21h",
      IG: "@imperio_cafe.resto",
      SinTACC: true
    },
    {
      nombre: "Querandi Café",
      direccion: "Av. Kelly esq. 21.",
      telefono: "2266-449862 / 02266-431700",
      FB: "Querandi Café",
      horarios: "Lunes a Sábados de 6:30 a 1:00hs. Domingos de 8:00 a 1:00hs"
    },
    {
      nombre: "Cavas Bar- Vinos & Restó",
      direccion: "Calle 27 N°886",
      telefono: "2266-442959",
      horarios: "Lunes a Viernes 11 a 14hs - Jueves a Domingos 20 a 2am",
      IG: "@cavas_bar",
      PetFriendly: true
    }
  ],
  restaurantes: [
    {
      nombre: "La Riviera",
      direccion: "Av. Gonzáles Chaves N° 498",
      telefono: "2266-639199",
      WSP: "2266-466444",
      IG: "@lariviera_bce",
      horarios: "Abierto mediodía y noche"
    },
    {
      nombre: "Ruta 55 Parrilla",
      direccion: "Av. Centenario N°1314",
      telefono: "2266-530038",
      IG: "@ruta55parrilla",
      horarios: "Lunes y Sábados mediodía y noche, Domingos cerrado"
    },
    {
      nombre: "Parrilla “Dile”",
      direccion: "Cruce de RN 226 y RP 55",
      telefono: "2266-449703",
      FB: "Parrilla al paso “Dile”",
      horarios: "Lunes a Viernes mediodía y noche"
    },
    {
      nombre: "Restaurante Bilbao",
      direccion: "Calle 18 esq. 13",
      telefono: "2266-526192",
      IG: "@restaurantebilbao",
      horarios: "Miércoles a Domingo 11 a 15h y 20 a 00h"
    },
    {
      nombre: "Rica Mar-Parrilla",
      direccion: "Av. Centenario N° 1083",
      telefono: "2266-463905",
      takeAway: true,
      horarios: "Jueves y Viernes de 17:30 a 00hs, Sábados y Domingos 8:00 a 00hs"
    },
    {
      nombre: "Gambito Parrilla al Carbón",
      direccion: "Av. Del Valle 487",
      telefono: "2266-514218",
      IG: "@gambito.parrillaalcarbon",
      horarios: "Lunes a Domingo de noche, Viernes a Domingo mediodía"
    },
    {
      nombre: "Casa Quinta Restó - Cocina de Autor",
      direccion: "Calle 59 N°950",
      telefono: "2266-472053",
      IG: "@casaquinta.resto",
      horarios: "Viernes y Sábados sólo de noche"
    },
    {
      nombre: "Parrilla Lo de Mariano",
      direccion: "Av. Centenario N°1316",
      telefono: "2266-415031",
      FB: "Parrilla Lo de Mariano",
      horarios: "Jueves a Sábado mediodía y noche, Domingo sólo mediodía"
    },
    {
      nombre: "Parilla Américo",
      direccion: "Calle18 esq. 13",
      WSP: "2266-473058",
      IG: "@americo_balcarce",
      horarios: "Lunes a Jueves de noche, Viernes a Domingos mediodía y noche, Comida por peso"
    },
    {
      nombre: "Sabores de la Abuela- Los Pinos",
      telefono: "2266-630758",
      FB: "Sabores de la Abuela",
      horarios: "Jueves a domingos de 10 a 00h"
    },
    {
      nombre: "La Posta de Cler- San Agustín",
      direccion: "Av. San Martín esquina Martiniana Molina, San Agustín",
      telefono: "2266-542880",
      horarios: "Martes a Domingos de 11 a 14hs",
      descripcion: "Pizzas, hamburguesas, sandguchón milanesa y milanesa napolitana"
    }
  ],
  pizzerias: [
    {
      nombre: "Pizzería Michelo's",
      direccion: "Av. Kelly N°971",
      telefono: "2266-464230 / 2266-530707",
      IG: "@pizzeriamichelos",
      horarios: "Abierto de Lunes a Lunes de 20 a 00 hs"
    },
    {
      nombre: "Mister Pizza",
      direccion: "Av. González Chaves N°454",
      telefono: "2266-420205",
      IG: "@misterpizzaypastas",
      horarios: "Martes a Sábados 11:30 a 14h, Martes a Domingo de 20 a cierre"
    },
    {
      nombre: "Donatella Pizza Italiana",
      direccion: "Calle 16 N°508",
      telefono: "2266-512186 /2266-660246",
      IG: "@donatellapizzaitaliana",
      horarios: "Martes a Domingos",
      takeAwayDelivery: true
    },
    {
      nombre: "La Kaserita",
      direccion: "Calle 7 N°468",
      telefono: "2266-543368",
      IG: "@lakaseritabalcarce",
      horarios: "Lunes a Domingos mediodía y noche",
      takeAwayDelivery: true
    },
    {
      nombre: "La Italiana Pizza",
      direccion: "Calle 28 y 23",
      telefono: "2266-460447",
      IG: "@la_italiana.pizzas",
      horarios: "Martes a Domingos 8:30 a 13:30hs / 18 a 22:30hs"
    },
    {
      nombre: "Pizzería y Bowling / Pool Mitre",
      direccion: "Av. Chaves 315",
      telefono: "2262467395",
      descripcion: "4 Canchas de bowling, 4 mesas de pool, tejo/metegol"
    },
    {
      nombre: "Pronto Pizza",
      direccion: "Calle 28 y 41",
      WSP: "2266-417400",
      takeAwayDelivery: true,
      IG: "@pronto_pizza_2020"
    },
    {
      nombre: "Mr Pool & Pizza",
      direccion: "Calle 11 e/ 20 y 18",
      telefono: "2266-479210",
      IG: "@mrpoolypizza"
    }
  ],
  cervecerias: [
    {
      nombre: "Ogham Cervecería",
      direccion: "Esquina Av. Suipacha y Av. Favaloro",
      telefono: "2266-416273 / WSP: 2266-511400",
      IG: "@oghambalbalcarce",
      horarios: "Martes a Domingos 19hs",
      SinTACC: true
    },
    {
      nombre: "La Bulonera Vermutería",
      direccion: "Av Centenario 1147",
      horarios: "Jueves a sábados 19 a 2h, Dom 11 a 15:30h",
      WSP: "2236-939511",
      IG: "labuloneravermuteria"
    },
    {
      nombre: "Shamrock Burger-Bar de Hamburguesas",
      direccion: "Av. Gonzales Chaves N°340",
      telefono: "2266-425772",
      IG: "@shamrockburger",
      horarios: "Martes a Domingos 20 a 23:30",
      DeliveryTakeAway: true
    },
    {
      nombre: "Macondo-Cervecería",
      direccion: "Av. González Chaves y 13",
      telefono: "2266-443506",
      IG: "@macondocerveceria",
      horarios: "Miércoles a Domingos a las 19hs",
      SinTACC: true
    },
    {
      nombre: "Chick's Oficial",
      direccion: "Av. Gonzáles Chaves y 9",
      WSP: "2266-486743",
      IG: "@chicks.oficial",
      horarios: "Martes a Domingos 19 a 23hs",
      SinTACC: true
    },
    {
      nombre: "Ruta 40 Cervecería",
      direccion: "Av. Chaves 394- Subsuelo",
      telefono: "2266-495595",
      horarios: "Miércoles a Domingos a partir de 19h",
      IG: "@ruta40cerveceria"
    },
    {
      nombre: "Bajo Cero Burguer",
      direccion: "Av. González Chaves N°510",
      horarios: "Miércoles a Domingos 19pm a 12:30am",
      Delivery: "2266-631462",
      IG: "@bajoceroburguer"
    },
    {
      nombre: "El Chiringuito Laguna Brava",
      direccion: "Ruta 226 Km35,5",
      descripcion: "Cerveza Artesanal y comida casera, con productos y materia prima local",
      telefono: "2266-662804",
      horarios: "Sábados, Domingos y feriados de 12 a 20hs",
      IG: "@elchiringuitolagunabrava"
    }
  ],
  heladerias: [
    {
      nombre: "Salvatore Helados",
      direccion: "Avda Favaloro N°968",
      telefono: "2266-541122",
      IG: "heladossalvatore",
      FB: "Salvatore Helados",
      mail: "salvatore-helados@hotmail.com"
    },
    {
      nombre: "Heladería Cyrano",
      direccion: "Calle 18 esq. 17",
      telefono: "2266-430006",
      IG: "heladoscyrano",
      FB: "Helados Cyrano",
      web: "www.heladeriacyrano.com.ar"
    },
    {
      nombre: "Fabrizio Helados",
      direccion: "Avda. Kelly y 17",
      telefono: "2266-431111",
      IG: "heladofabrizio",
      FB: "Helados Fabrizio"
    },
    {
      nombre: "Grido Helados",
      direccion: "Avda. Kelly N° 742",
      telefono: "2266-536300",
      IG: "gridoheladosbalcarce",
      FB: "Grido Helados Balcarce",
      web: "www.gridohelado.com.ar"
    },
    {
      nombre: "Oh Mora Helados",
      direccion: "Avda. Kelly esq. 27",
      telefono: "2266-431068",
      IG: "ohmorahelados",
      FB: "Heladería Mora"
    },
    {
      nombre: "Roomys Heladería",
      direccion: "Avda. González Cháves N° 546",
      telefono: "2266-442510",
      IG: "roomys.balcarce",
      FB: "Roomys Heladería Balcarce"
    }
  ]
};

export default function DondeComer() {
  const categorias = Object.keys(data);
  const [categoriaActiva, setCategoriaActiva] = useState(categorias[0]);

  return (
    <div className="comer-container">
      <div className="section-header">
        <BotonAtras ruta="/que-hacer" />
        <h1 className="section-title">Dónde Comer</h1>
      </div>


      {/* filtros */}
      <div className="atractivos-filtros">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`filtro-btn ${categoriaActiva === cat ? "active" : ""}`}
            onClick={() => setCategoriaActiva(cat)}
          >
            {cat}
          </button>
        ))}
      </div>


      {/* cards */}
      <div className="comer-grid">
        {data[categoriaActiva].map(item => (
          <div key={item.nombre} className="donde-comer-card">
            <h3>{item.nombre}</h3>
            <p>{item.direccion}</p>
            {item.telefono && <p>Tel: {item.telefono}</p>}
            {item.whatsapp && <p>WSP: {item.whatsapp}</p>}
            {item.IG && <p>IG: {item.IG}</p>}
            {item.FB && <p>FB: {item.FB}</p>}
            {item.horario && <p>Horario: {item.horario}</p>}
            {item.takeAway && <p>Take Away</p>}
            {item.sinTACC && <p>Sin T.A.C.C.</p>}
            {item.petFriendly && <p>Pet Friendly</p>}
          </div>
        ))}

      </div>
    </div>
  );
}
