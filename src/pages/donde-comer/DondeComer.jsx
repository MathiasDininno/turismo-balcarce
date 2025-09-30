import React, { useState } from "react";
import "./DondeComer.css";
import { useNavigate } from "react-router-dom";

const data = {
  "Restós y Cafeterías": [
    {
      nombre: "El Cóndor Café y Restó",
      direccion: "Calle 17 N° 576",
      horario: "Lunes a jue 8 a 22:30h / Vie y sáb 8 a 24h / Dom 8:30 a 22:30h",
      contacto: "Cel: 2266-578102",
      ig: "@elcondorbalcarce",
    },
    {
      nombre: "Brooklyn Café",
      direccion: "Calle 18 N° 771 / Av. Gonzáles Chaves N°487",
      horario: "8:00 a 12:30 y 16 a 20hs",
      contacto: "WSP: 2266-418657 / 2266-614608",
      ig: "@brooklyncafe.bce",
    },
    {
      nombre: "Guolis - Tienda y Café",
      direccion: "RN 226 Km 62.7",
      horario: "8 a 20hs",
      contacto: "Tel: 2266-484182",
      ig: "@guolis",
    },
  ],
  "Restaurantes y Parrillas": [
    {
      nombre: "La Riviera",
      direccion: "Av. Gonzáles Chaves N° 498",
      horario: "Mediodía y noche",
      contacto: "Tel: 2266-639199 / Wsp: 2266-466444",
      ig: "@lariviera_bce",
    },
    {
      nombre: "Ruta 55 Parrilla",
      direccion: "Av. Centenario N°1314",
      horario: "Lunes y Sábados mediodía y noche",
      contacto: "Tel: 2266-530038",
      ig: "@ruta55parrilla",
    },
  ],
  "Pizzerías": [
    {
      nombre: "Pizzería Michelo's",
      direccion: "Av. Kelly N°971",
      horario: "Todos los días 20 a 00hs",
      contacto: "Tel: 2266-464230 / 2266-530707",
      ig: "@pizzeriamichelos",
    },
    {
      nombre: "Mister Pizza",
      direccion: "Av. González Chaves N°454",
      horario: "Mar a Sáb 11:30 a 14h / Mar a Dom 20 a cierre",
      contacto: "Tel: 2266-420205",
      ig: "@misterpizzaypastas",
    },
    {
      nombre: "Donatella Pizza Italiana",
      direccion: "Calle 16 N°508",
      horario: "Abierto de Martes a Domingos",
      contacto: "Tel: 2266-512186/2266-660246",
      ig: "@donatellapizzaitaliana",
    },
    {
      nombre: "Mister Pizza",
      direccion: "Av. González Chaves N°454",
      horario: "Mar a Sáb 11:30 a 14h / Mar a Dom 20 a cierre",
      contacto: "Tel: 2266-420205",
      ig: "@misterpizzaypastas",
    },
    {
      nombre: "Mister Pizza",
      direccion: "Av. González Chaves N°454",
      horario: "Mar a Sáb 11:30 a 14h / Mar a Dom 20 a cierre",
      contacto: "Tel: 2266-420205",
      ig: "@misterpizzaypastas",
    },
    {
      nombre: "Mister Pizza",
      direccion: "Av. González Chaves N°454",
      horario: "Mar a Sáb 11:30 a 14h / Mar a Dom 20 a cierre",
      contacto: "Tel: 2266-420205",
      ig: "@misterpizzaypastas",
    },
    {
      nombre: "Mister Pizza",
      direccion: "Av. González Chaves N°454",
      horario: "Mar a Sáb 11:30 a 14h / Mar a Dom 20 a cierre",
      contacto: "Tel: 2266-420205",
      ig: "@misterpizzaypastas",
    },

  ],
  "Cervecerías y Hamburgueserías": [
    {
      nombre: "Ogham Cervecería",
      direccion: "Esquina Av. Suipacha y Av. Favaloro",
      horario: "Mar a Dom 19hs",
      contacto: "Tel: 2266-416273 / Wsp: 2266-511400",
      ig: "@oghambalbalcarce",
    },
    {
      nombre: "Shamrock Burger",
      direccion: "Av. Gonzales Chaves N°340",
      horario: "Mar a Dom 20 a 23:30hs",
      contacto: "Tel: 2266-425772",
      ig: "@shamrockburger",
    },
  ],
  "Heladerías": [
    {
      nombre: "Salvatore Helados",
      direccion: "Avda Favaloro N°968",
      horario: "Consultar",
      contacto: "Tel: 2266-541122",
      ig: "heladossalvatore",
    },
    {
      nombre: "Heladería Cyrano",
      direccion: "Calle 18 esq. 17",
      horario: "Consultar",
      contacto: "Tel: 2266-430006",
      ig: "heladoscyrano",
    },
  ],
};

export default function DondeComer() {
  const categorias = Object.keys(data);
  const [categoriaActiva, setCategoriaActiva] = useState(categorias[0]);
  const navigate = useNavigate();

  return (
    <div className="comer-container">
      <h1 className="titulo">Dónde Comer</h1>
      <button className="btn-atras" onClick={() => navigate("/que-hacer")}>
        ← Atrás
      </button>

      {/* filtros */}
      <div className="comer-filtros">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`filtro-btn ${categoriaActiva === cat ? "activo" : ""
              }`}
            onClick={() => setCategoriaActiva(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* cards */}
      <div className="comer-grid">
        {data[categoriaActiva].map((lugar, index) => (
          <div className="comer-card" key={index}>
            <h2>{lugar.nombre}</h2>
            <p>
              <strong>Dirección:</strong> {lugar.direccion}
            </p>
            <p>
              <strong>Horario:</strong> {lugar.horario}
            </p>
            <p>
              <strong>Contacto:</strong> {lugar.contacto}
            </p>
            <p>
              <strong>Instagram:</strong> {lugar.ig}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
