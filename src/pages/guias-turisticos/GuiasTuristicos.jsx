import React from "react";
import { useNavigate } from "react-router-dom";
import "./GuiasTuristicos.css";

export default function GuiasTuristicos() {
  const navigate = useNavigate();

  return (
    <div className="guias-container">
      <div className="guias-header">
        <button className="btn-atras" onClick={() => navigate("/")}>
          ← Atrás
        </button>
        <h1 className="guias-title">Guías Turísticos en Balcarce</h1>
      </div>

      <div className="guias-grid">
        {/* Sandra Castro */}
        <div className="guia-card">
          <h3>Mil Rumbos con tu mochila</h3>
          <p><b>Guía:</b> Sandra Castro</p>
          <p><b>Especialidad:</b> Bici turismo, City tour, Experiencia Mustafá, paseos en San Agustín y Los Pinos, Circuito Salamone, Masonería en Balcarce, Geoparque Pun Antu.</p>
          <p><b>Sellos de calidad:</b> Safe Travel y Turismo Naturaleza</p>
          <p><b>Cel:</b> 2266-538103</p>
          <p><b>IG:</b> <a href="https://instagram.com/mil.rimbos_sandracastro" target="_blank" rel="noreferrer">mil.rimbos_sandracastro</a></p>
        </div>

        {/* Cristina Mateos */}
        <div className="guia-card">
          <h3>Circuitos Guiados en Balcarce</h3>
          <p><b>Guía:</b> Cristina Mateos</p>
          <p><b>Especialidad:</b> Plaza Libertad, Cerro el Triunfo, Autódromo, Sistema Serrano, Obras de Salamone, Mirador, Geoparque, Leyendas y más.</p>
          <p><b>Servicios:</b> Contingentes educativos, jubilados o particulares</p>
          <p><b>Cel:</b> 2266-516963</p>
        </div>

        {/* Marina */}
        <div className="guia-card">
          <h3>Marina De Ibarlucea</h3>
          <p><b>Tel:</b> 2266-442003</p>
          <p><b>Email:</b> <a href="mailto:marinaibarlucea@yahoo.com.ar">marinaibarlucea@yahoo.com.ar</a></p>
        </div>

        {/* Ermelinda */}
        <div className="guia-card">
          <h3>Ermelinda Ortigosa</h3>
          <p><b>Tel:</b> 2266-425919 / 520111</p>
          <p><b>Email:</b> <a href="mailto:orfilinda55@gmail.com">orfilinda55@gmail.com</a></p>
        </div>
      </div>
    </div>
  );
}
